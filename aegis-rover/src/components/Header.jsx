import "./Header.css";

const fmt = (d) =>
  d.toLocaleTimeString("en-GB", { hour12: false }) + "  " +
  d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }).toUpperCase();

export default function Header({ now, isOnline, connStatus }) {
  const connColor =
    connStatus === "Connected" ? "green" :
    connStatus === "Connecting" ? "yellow" :
    connStatus === "Failed" ? "red" : "gray";

  return (
    <header className="site-header">
      <div className="header-left">
        <div className="header-logo">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <polygon points="16,2 30,10 30,22 16,30 2,22 2,10" stroke="#00dcff" strokeWidth="1.5" fill="none" opacity="0.6"/>
            <polygon points="16,6 26,11.5 26,20.5 16,26 6,20.5 6,11.5" stroke="#00dcff" strokeWidth="1" fill="rgba(0,220,255,0.06)"/>
            <circle cx="16" cy="16" r="4" fill="#00dcff" opacity="0.9"/>
            <line x1="16" y1="6" x2="16" y2="12" stroke="#00dcff" strokeWidth="1" opacity="0.5"/>
            <line x1="16" y1="20" x2="16" y2="26" stroke="#00dcff" strokeWidth="1" opacity="0.5"/>
            <line x1="6" y1="11.5" x2="12" y2="15" stroke="#00dcff" strokeWidth="1" opacity="0.5"/>
            <line x1="20" y1="17" x2="26" y2="20.5" stroke="#00dcff" strokeWidth="1" opacity="0.5"/>
            <line x1="26" y1="11.5" x2="20" y2="15" stroke="#00dcff" strokeWidth="1" opacity="0.5"/>
            <line x1="12" y1="17" x2="6" y2="20.5" stroke="#00dcff" strokeWidth="1" opacity="0.5"/>
          </svg>
        </div>
        <div>
          <h1 className="header-title">AEGIS ROVER</h1>
          <p className="header-sub">Command &amp; Control Interface · Unit #AEG-001</p>
        </div>
      </div>

      <div className="header-right">
        <div className="header-stat">
          <span className="hs-label">NETWORK</span>
          <span className={`hs-value ${isOnline ? "hs-green" : "hs-red"}`}>
            <span className={`dot dot-${isOnline ? "green" : "red"}`}></span>
            {isOnline ? "ONLINE" : "OFFLINE"}
          </span>
        </div>
        <div className="header-divider"></div>
        <div className="header-stat">
          <span className="hs-label">ROBOT</span>
          <span className={`hs-value hs-${connColor}`}>
            <span className={`dot dot-${connColor}`}></span>
            {connStatus.toUpperCase()}
          </span>
        </div>
        <div className="header-divider"></div>
        <div className="header-stat">
          <span className="hs-label">SYSTEM TIME</span>
          <span className="hs-value hs-cyan">{fmt(now)}</span>
        </div>
      </div>
    </header>
  );
}
