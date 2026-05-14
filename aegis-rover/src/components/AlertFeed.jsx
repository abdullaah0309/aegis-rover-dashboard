import { useRef, useEffect } from "react";
import "./AlertFeed.css";

const severityMap = {
  Info:     { cls: "badge-cyan",   dot: "dot-cyan",   icon: "ℹ" },
  Warning:  { cls: "badge-yellow", dot: "dot-yellow",  icon: "⚠" },
  Critical: { cls: "badge-red",    dot: "dot-red",     icon: "✕" },
};

const fmtTime = (d) => d.toLocaleTimeString("en-GB", { hour12: false });

export default function AlertFeed({ alerts }) {
  const endRef = useRef(null);

  // Don't auto-scroll – latest alerts are at top
  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Alert Feed</span>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="badge badge-gray" style={{ fontSize: "9px" }}>{alerts.length} events</span>
          {alerts.some(a => a.severity === "Critical") && (
            <span className="badge badge-red">
              <span className="dot dot-red"></span>
              CRITICAL
            </span>
          )}
        </div>
      </div>

      {/* Column headers */}
      <div className="af-header-row">
        <span className="af-col af-col-time">TIME</span>
        <span className="af-col af-col-sev">SEVERITY</span>
        <span className="af-col af-col-event">EVENT</span>
        <span className="af-col af-col-action">ACTION TAKEN</span>
      </div>

      <div className="af-scroll">
        {alerts.length === 0 && (
          <div className="af-empty">No alerts recorded</div>
        )}
        {alerts.map((a) => {
          const s = severityMap[a.severity] || severityMap.Info;
          return (
            <div key={a.id} className={`af-row ${a.severity === "Critical" ? "af-row-crit" : ""}`}>
              <span className="af-time">{fmtTime(a.ts)}</span>
              <span>
                <span className={`badge ${s.cls}`} style={{ fontSize: "9px", padding: "2px 7px" }}>
                  <span className={`dot ${s.dot}`}></span>
                  {a.severity}
                </span>
              </span>
              <span className="af-event">{a.event}</span>
              <span className="af-action">{a.action}</span>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>
    </div>
  );
}
