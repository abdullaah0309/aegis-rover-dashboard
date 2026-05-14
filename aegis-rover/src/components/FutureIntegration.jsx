import "./FutureIntegration.css";

const items = [
  {
    phase: "Phase 1",
    title: "REST API Backend (Raspberry Pi / Jetson)",
    items: [
      "Run Flask/FastAPI server on robot",
      "Implement GET /api/status — motor state, uptime, mode",
      "Implement GET /api/sensors — distances, IMU, temperature, motor load",
      "Implement GET /api/alerts — recent alert queue",
      "Implement POST /api/control — receive command strings",
    ],
    color: "var(--cyan)",
  },
  {
    phase: "Phase 2",
    title: "WebSocket Real-time Stream",
    items: [
      "Replace REST polling with WebSocket server on robot",
      "Push sensor frames at 10Hz over ws://",
      "Stream MJPEG or H.264 camera feed via WebRTC",
      "Bidirectional control with ACK/NACK",
    ],
    color: "var(--blue)",
  },
  {
    phase: "Phase 3",
    title: "AI / Computer Vision Integration",
    items: [
      "Connect YOLO object detection output to alert feed",
      "Show bounding-box overlays on camera feed",
      "Integrate person-detection → threat level upgrade",
      "Log detection events to persistent alert history",
    ],
    color: "var(--purple)",
  },
  {
    phase: "Phase 4",
    title: "Advanced Dashboard Features",
    items: [
      "Map/path visualization with Leaflet.js or Canvas",
      "Historical sensor graphs with recharts",
      "Multi-robot support (tab per unit)",
      "PWA / mobile app packaging for field ops",
    ],
    color: "var(--green)",
  },
];

export default function FutureIntegration() {
  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Integration Roadmap</span>
        <span className="card-subtitle">FUTURE PHASES</span>
      </div>
      <div className="fi-grid">
        {items.map(item => (
          <div key={item.phase} className="fi-item" style={{ borderLeft: `2px solid ${item.color}` }}>
            <div className="fi-phase" style={{ color: item.color }}>{item.phase}</div>
            <div className="fi-title">{item.title}</div>
            <ul className="fi-list">
              {item.items.map((t, i) => (
                <li key={i} className="fi-li">
                  <span className="fi-bullet" style={{ background: item.color }}></span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
