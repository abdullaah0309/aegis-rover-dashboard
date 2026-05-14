import { useState, useRef, useEffect } from "react";
import "./CameraPanel.css";

export default function CameraPanel({ addAlert }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const [camStatus, setCamStatus] = useState("idle"); // idle | loading | active | denied | unavailable | stopped
  const [snapshot, setSnapshot] = useState(null);
  const [snapshotTime, setSnapshotTime] = useState(null);

  const startCamera = async () => {
    setCamStatus("loading");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCamStatus("unavailable");
      addAlert("Warning", "Camera API not available", "Browser does not support getUserMedia");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setCamStatus("active");
      addAlert("Info", "Camera stream started", "Live feed active on operator dashboard");
    } catch (err) {
      if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
        setCamStatus("denied");
        addAlert("Warning", "Camera permission denied", "User blocked camera access");
      } else {
        setCamStatus("unavailable");
        addAlert("Warning", "Camera not available", err.message);
      }
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
    setCamStatus("stopped");
    addAlert("Info", "Camera stream stopped", "Feed terminated by operator");
  };

  const captureSnapshot = () => {
    if (!videoRef.current || camStatus !== "active") return;
    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataURL = canvas.toDataURL("image/png");
    setSnapshot(dataURL);
    const now = new Date();
    setSnapshotTime(now.toLocaleTimeString());
    addAlert("Info", "Snapshot captured", `Frame saved at ${now.toLocaleTimeString()}`);
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    };
  }, []);

  const statusMap = {
    idle: { label: "Camera Offline", cls: "cam-gray" },
    loading: { label: "Requesting Permission…", cls: "cam-yellow" },
    active: { label: "Camera Online", cls: "cam-green" },
    denied: { label: "Camera Permission Denied", cls: "cam-red" },
    unavailable: { label: "Camera Not Available", cls: "cam-red" },
    stopped: { label: "Camera Stopped", cls: "cam-gray" },
  };

  const s = statusMap[camStatus] || statusMap.idle;

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Camera Interface</span>
        <span className={`badge ${s.cls === "cam-green" ? "badge-green" : s.cls === "cam-yellow" ? "badge-yellow" : s.cls === "cam-red" ? "badge-red" : "badge-gray"}`}>
          <span className={`dot ${s.cls === "cam-green" ? "dot-green" : s.cls === "cam-yellow" ? "dot-yellow" : s.cls === "cam-red" ? "dot-red" : "dot-gray"}`}></span>
          {s.label}
        </span>
      </div>

      {/* Video feed area */}
      <div className="cam-viewport">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`cam-video ${camStatus === "active" ? "cam-video-active" : ""}`}
        />
        {camStatus !== "active" && (
          <div className="cam-overlay">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(0,220,255,0.3)" strokeWidth="1">
              <path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
            </svg>
            <p className="cam-overlay-text">
              {camStatus === "idle" && "Press Start Camera to begin"}
              {camStatus === "denied" && "Camera access was denied by the browser"}
              {camStatus === "unavailable" && "Camera hardware not detected"}
              {camStatus === "stopped" && "Camera stream terminated"}
              {camStatus === "loading" && "Requesting camera access…"}
            </p>
            {(camStatus === "denied" || camStatus === "unavailable") && (
              <p className="cam-overlay-hint">Check browser permissions or connect a camera device</p>
            )}
          </div>
        )}
        <canvas ref={canvasRef} style={{ display: "none" }} />
        {camStatus === "active" && (
          <div className="cam-live-badge">
            <span className="dot dot-red"></span> LIVE
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="cam-controls">
        {(camStatus === "idle" || camStatus === "stopped" || camStatus === "denied" || camStatus === "unavailable") && (
          <button className="btn btn-green btn-sm" onClick={startCamera}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
            Start Camera
          </button>
        )}
        {camStatus === "loading" && (
          <button className="btn btn-sm" disabled>
            Requesting…
          </button>
        )}
        {camStatus === "active" && (
          <>
            <button className="btn btn-red btn-sm" onClick={stopCamera}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
              Stop
            </button>
            <button className="btn btn-sm" onClick={captureSnapshot}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M20.94 11A8.994 8.994 0 1 1 9 3.06"/><path d="M20 4L8.12 15.88M14.47 14.48L20 20"/></svg>
              Snapshot
            </button>
          </>
        )}
      </div>

      {/* Snapshot preview */}
      {snapshot && (
        <div className="cam-snapshot">
          <div className="cam-snapshot-header">
            <span className="card-subtitle">SNAPSHOT · {snapshotTime}</span>
            <button className="btn btn-sm" onClick={() => {
              const a = document.createElement("a"); a.href = snapshot;
              a.download = `aegis_snapshot_${Date.now()}.png`; a.click();
            }}>Download</button>
          </div>
          <img src={snapshot} alt="Captured snapshot" className="cam-snapshot-img" />
        </div>
      )}
    </div>
  );
}
