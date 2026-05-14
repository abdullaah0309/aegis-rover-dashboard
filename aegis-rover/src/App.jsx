import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import "./App.css";

const socket = io();

function App() {
  const videoRef = useRef(null);

  const [battery, setBattery] = useState("Unknown");
  const [remoteBattery, setRemoteBattery] = useState("Waiting...");
  const [isPhone, setIsPhone] = useState(false);

  useEffect(() => {
    const mobile =
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    setIsPhone(mobile);

    if (mobile) {
      startPhoneMode();
    }

    socket.on("dashboard-data", (data) => {
      if (data.battery) {
        setRemoteBattery(data.battery);
      }

      if (data.image && videoRef.current) {
        videoRef.current.src = data.image;
      }
    });
  }, []);

  async function startPhoneMode() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      const video = document.createElement("video");
      video.srcObject = stream;
      video.play();

      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      setInterval(async () => {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        ctx.drawImage(video, 0, 0);

        const image = canvas.toDataURL("image/jpeg", 0.5);

        let batteryLevel = "Unknown";

        if (navigator.getBattery) {
          const battery = await navigator.getBattery();
          batteryLevel = Math.round(battery.level * 100) + "%";
          setBattery(batteryLevel);
        }

        socket.emit("phone-data", {
          image,
          battery: batteryLevel,
        });
      }, 200);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div
      style={{
        background: "#050816",
        minHeight: "100vh",
        color: "cyan",
        padding: "20px",
        fontFamily: "monospace",
      }}
    >
      <h1>AEGIS ROVER LIVE CONTROL</h1>

      {isPhone ? (
        <>
          <h2>PHONE MODE</h2>
          <p>Sending camera + battery data...</p>
          <p>Battery: {battery}</p>
        </>
      ) : (
        <>
          <h2>CONTROL ROOM MODE</h2>

          <p>Remote Battery: {remoteBattery}</p>

          <img
            ref={videoRef}
            alt="live"
            style={{
              width: "100%",
              maxWidth: "700px",
              border: "2px solid cyan",
            }}
          />
        </>
      )}
    </div>
  );
}

export default App;