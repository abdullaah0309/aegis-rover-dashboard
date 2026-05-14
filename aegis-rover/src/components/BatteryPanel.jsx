import { useState, useEffect, useRef } from "react";
import "./BatteryPanel.css";

const fmtTime = (secs) => {
  if (!isFinite(secs) || secs < 0) return "—";
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
};

export default function BatteryPanel({ addAlert }) {
  const [state, setState] = useState("idle"); // idle | unsupported | active
  const [battery, setBattery] = useState(null);
  const batteryRef = useRef(null);

  const updateBattery = (b) => {
    setBattery({
      level: Math.round(b.level * 100),
      charging: b.charging,
      chargingTime: b.chargingTime,
      dischargingTime: b.dischargingTime,
    });
  };

  const enableBattery = async () => {
    if (!("getBattery" in navigator)) {
      setState("unsupported");
      addAlert("Info", "Battery Status API not supported", "Your browser does not support the Battery API");
      return;
    }
    try {
      const b = await navigator.getBattery();
      batteryRef.current = b;
      updateBattery(b);
      setState("active");
      addAlert("Info", "Device battery monitoring enabled", `Battery at ${Math.round(b.level * 100)}%`);

      b.addEventListener("levelchange", () => updateBattery(b));
      b.addEventListener("chargingchange", () => {
        updateBattery(b);
        addAlert("Info", b.charging ? "Device plugged in" : "Device unplugged", "Charging state changed");
      });
      b.addEventListener("chargingtimechange", () => updateBattery(b));
      b.addEventListener("dischargingtimechange", () => updateBattery(b));
    } catch (err) {
      setState("unsupported");
      addAlert("Warning", "Battery API access failed", err.message);
    }
  };

  useEffect(() => {
    return () => {
      // cleanup listeners on unmount if battery object available
      if (batteryRef.current) {
        // Battery manager doesn't expose removeEventListener in all browsers, safe no-op
      }
    };
  }, []);

  const getBarColor = (level) => {
    if (level > 60) return "var(--green)";
    if (level > 30) return "var(--yellow)";
    return "var(--red)";
  };

  const getBadge = (level) => {
    if (level > 60) return "badge-green";
    if (level > 30) return "badge-yellow";
    return "badge-red";
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Device Battery</span>
        {state === "active" && battery && (
          <span className={`badge ${getBadge(battery.level)}`}>
            {battery.charging ? "⚡ Charging" : `${battery.level}%`}
          </span>
        )}
      </div>

      {state === "idle" && (
        <div className="bat-idle">
          <div className="bat-idle-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(0,220,255,0.35)" strokeWidth="1">
              <rect x="1" y="6" width="18" height="12" rx="2"/><path d="M23 13v-2"/><line x1="5" y1="12" x2="7" y2="12"/>
              <line x1="9" y1="10" x2="9" y2="14"/><line x1="9" y1="12" x2="11" y2="12"/>
            </svg>
          </div>
          <p className="bat-idle-text">Real device battery data via Battery Status API</p>
          <button className="btn btn-cyan btn-lg" style={{color:"var(--cyan)"}} onClick={enableBattery}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="1" y="6" width="18" height="12" rx="2"/><path d="M23 13v-2"/>
              <line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/>
            </svg>
            Enable Device Status
          </button>
        </div>
      )}

      {state === "unsupported" && (
        <div className="bat-unsupported">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
          </svg>
          <p className="bat-error-text">Battery API not supported on this browser</p>
          <p className="bat-error-hint">Try Chrome or Edge on desktop/Android for full Battery API support.</p>
        </div>
      )}

      {state === "active" && battery && (
        <div className="bat-data">
          {/* Big battery display */}
          <div className="bat-visual">
            <div className="bat-body">
              <div
                className="bat-fill"
                style={{
                  width: `${battery.level}%`,
                  background: getBarColor(battery.level),
                  boxShadow: `0 0 8px ${getBarColor(battery.level)}`,
                }}
              ></div>
            </div>
            <div className="bat-tip"></div>
            <span className="bat-pct" style={{ color: getBarColor(battery.level) }}>
              {battery.level}%
            </span>
          </div>

          {/* Stats grid */}
          <div className="bat-stats">
            <div className="bat-stat">
              <span className="bat-stat-label">Status</span>
              <span className={`bat-stat-value ${battery.charging ? "bsv-green" : "bsv-yellow"}`}>
                {battery.charging ? "⚡ Charging" : "Discharging"}
              </span>
            </div>
            <div className="bat-stat">
              <span className="bat-stat-label">Charge Level</span>
              <span className="bat-stat-value" style={{ color: getBarColor(battery.level) }}>
                {battery.level}%
              </span>
            </div>
            {battery.charging && (
              <div className="bat-stat">
                <span className="bat-stat-label">Full charge in</span>
                <span className="bat-stat-value bsv-cyan">{fmtTime(battery.chargingTime)}</span>
              </div>
            )}
            {!battery.charging && (
              <div className="bat-stat">
                <span className="bat-stat-label">Time remaining</span>
                <span className="bat-stat-value bsv-cyan">{fmtTime(battery.dischargingTime)}</span>
              </div>
            )}
          </div>

          <p className="bat-note">⚠ Live data from your device via Browser Battery Status API</p>
        </div>
      )}
    </div>
  );
}
