import "./ThreatEngine.css";

const LEVELS = [
  { id: "Normal",   color: "var(--green)",  bg: "rgba(0,230,118,0.08)",   border: "rgba(0,230,118,0.3)",   icon: "✓", desc: "All systems nominal. No threats detected." },
  { id: "Caution",  color: "var(--yellow)", bg: "rgba(255,204,0,0.08)",   border: "rgba(255,204,0,0.3)",   icon: "!", desc: "Object within 1.5m detected. Reduce speed." },
  { id: "High",     color: "var(--orange)", bg: "rgba(255,140,0,0.08)",   border: "rgba(255,140,0,0.35)",  icon: "!!", desc: "Object within 0.8m. Immediate evasion recommended." },
  { id: "Critical", color: "var(--red)",    bg: "rgba(255,45,85,0.1)",    border: "rgba(255,45,85,0.45)",  icon: "✕", desc: "High-impact detected or collision imminent. STOP NOW." },
];

const RULES = [
  { rule: "Front/Left/Right distance < 1.5m", outcome: "Caution" },
  { rule: "Any distance < 0.8m", outcome: "High" },
  { rule: "IMU impact > 6.5g", outcome: "Critical" },
  { rule: "Emergency Stop clicked", outcome: "Critical" },
  { rule: "Robot disconnected (offline)", outcome: "Warning" },
  { rule: "All distances > 1.5m, IMU normal", outcome: "Normal" },
];

export default function ThreatEngine({ threatLevel, sensors, simMode }) {
  const active = LEVELS.find(l => l.id === threatLevel) || LEVELS[0];
  const { frontDist, leftDist, rightDist, imuImpact } = sensors;

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Threat Engine</span>
        <span className="card-subtitle">FRONTEND EVALUATION</span>
      </div>

      {/* Active threat display */}
      <div className="te-active" style={{ background: active.bg, border: `1px solid ${active.border}`, borderRadius: "var(--radius-lg)" }}>
        <div className="te-icon" style={{ color: active.color, border: `1px solid ${active.border}` }}>
          {active.icon}
        </div>
        <div className="te-info">
          <div className="te-level" style={{ color: active.color }}>{active.id.toUpperCase()}</div>
          <div className="te-desc">{active.desc}</div>
        </div>
        {threatLevel === "Critical" && <div className="te-flash"></div>}
      </div>

      {/* Level meter */}
      <div className="te-meter">
        {LEVELS.map((l, i) => (
          <div
            key={l.id}
            className={`te-meter-seg ${l.id === threatLevel ? "te-meter-active" : ""}`}
            style={{
              background: l.id === threatLevel ? l.color : "rgba(255,255,255,0.05)",
              boxShadow: l.id === threatLevel ? `0 0 12px ${l.color}` : "none",
            }}
          >
            <span style={{ color: l.id === threatLevel ? "#000" : "var(--text-muted)", fontFamily: "var(--font-display)", fontSize: "9px", fontWeight: 700 }}>
              {l.id.toUpperCase()}
            </span>
          </div>
        ))}
      </div>

      {/* Current readings */}
      {simMode && (
        <div className="te-readings">
          <div className="te-reading">
            <span className="ter-label">Front</span>
            <span className="ter-val" style={{ color: frontDist < 0.8 ? "var(--red)" : frontDist < 1.5 ? "var(--yellow)" : "var(--green)" }}>
              {frontDist.toFixed(2)}m
            </span>
          </div>
          <div className="te-reading">
            <span className="ter-label">Left</span>
            <span className="ter-val" style={{ color: leftDist < 0.8 ? "var(--red)" : leftDist < 1.5 ? "var(--yellow)" : "var(--green)" }}>
              {leftDist.toFixed(2)}m
            </span>
          </div>
          <div className="te-reading">
            <span className="ter-label">Right</span>
            <span className="ter-val" style={{ color: rightDist < 0.8 ? "var(--red)" : rightDist < 1.5 ? "var(--yellow)" : "var(--green)" }}>
              {rightDist.toFixed(2)}m
            </span>
          </div>
          <div className="te-reading">
            <span className="ter-label">IMU</span>
            <span className="ter-val" style={{ color: imuImpact > 6.5 ? "var(--red)" : imuImpact > 4 ? "var(--yellow)" : "var(--green)" }}>
              {imuImpact.toFixed(2)}g
            </span>
          </div>
        </div>
      )}

      {/* Rules table */}
      <div className="te-rules">
        <div className="te-rules-title">Evaluation Rules</div>
        {RULES.map((r, i) => (
          <div key={i} className="te-rule">
            <span className="ter-rule-text">{r.rule}</span>
            <span className={`badge ${
              r.outcome === "Critical" ? "badge-red" :
              r.outcome === "High" ? "badge-orange" :
              r.outcome === "Caution" || r.outcome === "Warning" ? "badge-yellow" : "badge-green"
            }`} style={{fontSize:"9px", padding:"2px 7px"}}>
              {r.outcome}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
