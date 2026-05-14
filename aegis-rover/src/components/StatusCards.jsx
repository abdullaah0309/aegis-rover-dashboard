import "./StatusCards.css";

const fmtTime = (d) => d.toLocaleTimeString("en-GB", { hour12: false });
const fmtDate = (d) => d.toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "short", year: "numeric" }).toUpperCase();

const threatStyle = {
  Normal: { cls: "sc-green", badge: "badge-green", label: "NORMAL" },
  Caution: { cls: "sc-yellow", badge: "badge-yellow", label: "CAUTION" },
  High: { cls: "sc-orange", badge: "badge-orange", label: "HIGH ALERT" },
  Critical: { cls: "sc-red", badge: "badge-red", label: "CRITICAL" },
};

export default function StatusCards({ now, lastUIUpdate, isOnline, connStatus, threatLevel, simMode }) {
  const t = threatStyle[threatLevel] || threatStyle.Normal;
  const connBadge =
    connStatus === "Connected" ? "badge-green" :
    connStatus === "Connecting" ? "badge-yellow" :
    connStatus === "Failed" ? "badge-red" : "badge-gray";

  return (
    <div className="status-cards">
      {/* Clock */}
      <div className="sc-card">
        <div className="sc-icon sc-cyan">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>
          </svg>
        </div>
        <div className="sc-body">
          <div className="sc-label">SYSTEM CLOCK</div>
          <div className="sc-value sc-cyan">{fmtTime(now)}</div>
          <div className="sc-sub">{fmtDate(now)}</div>
        </div>
      </div>

      {/* Last update */}
      <div className="sc-card">
        <div className="sc-icon sc-blue">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polyline points="23,4 23,10 17,10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
          </svg>
        </div>
        <div className="sc-body">
          <div className="sc-label">LAST UI UPDATE</div>
          <div className="sc-value sc-blue">{fmtTime(lastUIUpdate)}</div>
          <div className="sc-sub">{fmtDate(lastUIUpdate)}</div>
        </div>
      </div>

      {/* Network */}
      <div className="sc-card">
        <div className={`sc-icon ${isOnline ? "sc-green" : "sc-red"}`}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1" fill="currentColor"/>
          </svg>
        </div>
        <div className="sc-body">
          <div className="sc-label">NETWORK STATUS</div>
          <div className={`sc-value ${isOnline ? "sc-green" : "sc-red"}`}>
            {isOnline ? "ONLINE" : "OFFLINE"}
          </div>
          <div className="sc-sub">{isOnline ? "Browser network active" : "No network detected"}</div>
        </div>
      </div>

      {/* Robot conn */}
      <div className="sc-card">
        <div className={`sc-icon ${connStatus === "Connected" ? "sc-green" : connStatus === "Failed" ? "sc-red" : "sc-cyan"}`}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="2" y="7" width="6" height="13" rx="1"/><path d="M8 10h4a2 2 0 0 1 2 2v1h4a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-4v-3"/><path d="M8 14h6"/>
          </svg>
        </div>
        <div className="sc-body">
          <div className="sc-label">ROBOT LINK</div>
          <div className={`sc-value ${connStatus === "Connected" ? "sc-green" : connStatus === "Failed" ? "sc-red" : connStatus === "Connecting" ? "sc-yellow" : "sc-gray"}`}>
            {connStatus.toUpperCase()}
          </div>
          <div className="sc-sub">
            <span className={`badge ${connBadge}`} style={{fontSize:"9px"}}>
              <span className={`dot dot-${connStatus === "Connected" ? "green" : connStatus === "Connecting" ? "yellow" : connStatus === "Failed" ? "red" : "gray"}`}></span>
              {connStatus}
            </span>
          </div>
        </div>
      </div>

      {/* Threat */}
      <div className={`sc-card sc-threat-card sc-threat-${threatLevel.toLowerCase()}`}>
        <div className={`sc-icon ${t.cls}`}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
        </div>
        <div className="sc-body">
          <div className="sc-label">THREAT LEVEL</div>
          <div className={`sc-value ${t.cls}`}>{t.label}</div>
          <div className="sc-sub">{simMode ? "Sim Mode Active" : "Real-time evaluation"}</div>
        </div>
      </div>

      {/* Mode */}
      <div className="sc-card">
        <div className={`sc-icon ${simMode ? "sc-purple" : "sc-gray"}`}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polygon points="5,3 19,12 5,21 5,3"/>
          </svg>
        </div>
        <div className="sc-body">
          <div className="sc-label">OPERATION MODE</div>
          <div className={`sc-value ${simMode ? "sc-purple" : "sc-gray"}`}>
            {simMode ? "SIMULATION" : "STANDBY"}
          </div>
          <div className="sc-sub">{simMode ? "Sensor simulation running" : "Awaiting robot data"}</div>
        </div>
      </div>
    </div>
  );
}
