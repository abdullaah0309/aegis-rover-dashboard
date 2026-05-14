import "./ControlPanel.css";

const COMMANDS = [
  { id: "START_PATROL",      label: "Start Patrol",      icon: "▶", cls: "btn-green",  desc: "Begin autonomous patrol route" },
  { id: "STOP_PATROL",       label: "Stop Patrol",       icon: "⏹", cls: "",           desc: "Halt patrol sequence" },
  { id: "EMERGENCY_STOP",    label: "Emergency Stop",    icon: "⛔", cls: "btn-red",    desc: "Immediate full stop" },
  { id: "RETURN_TO_BASE",    label: "Return to Base",    icon: "⟵", cls: "btn-yellow", desc: "Navigate to home position" },
  { id: "ENABLE_MANUAL",     label: "Enable Manual",     icon: "🎮", cls: "btn-purple", desc: "Engage manual control mode" },
  { id: "DISABLE_MANUAL",    label: "Disable Manual",    icon: "🔒", cls: "",           desc: "Return to autonomous mode" },
  { id: "CAPTURE_SNAPSHOT",  label: "Capture Snapshot",  icon: "📸", cls: "btn-cyan",   desc: "Trigger robot camera snapshot" },
];

export default function ControlPanel({ connStatus, sendControlCommand, addAlert }) {
  const connected = connStatus === "Connected";

  const handleCmd = async (cmd) => {
    if (!connected) {
      addAlert("Warning", `Command blocked: ${cmd.label}`, "Robot not connected. Command not sent.");
      return;
    }
    if (cmd.id === "EMERGENCY_STOP") {
      addAlert("Critical", "EMERGENCY STOP activated", "All motors halted immediately");
    }
    await sendControlCommand(cmd.id);
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Operator Control</span>
        {!connected && (
          <span className="badge badge-gray">
            <span className="dot dot-gray"></span>
            Robot not connected
          </span>
        )}
        {connected && (
          <span className="badge badge-green">
            <span className="dot dot-green"></span>
            Commands active
          </span>
        )}
      </div>

      {!connected && (
        <div className="cp-warning">
          ⚠ Robot not connected — Commands will be blocked until a robot connection is established.
        </div>
      )}

      <div className="cp-grid">
        {COMMANDS.map(cmd => (
          <button
            key={cmd.id}
            className={`cp-btn ${cmd.cls} ${!connected ? "cp-btn-disabled" : ""} ${cmd.id === "EMERGENCY_STOP" ? "cp-estop" : ""}`}
            onClick={() => handleCmd(cmd)}
            title={cmd.desc}
          >
            <span className="cp-btn-icon">{cmd.icon}</span>
            <span className="cp-btn-label">{cmd.label}</span>
            {!connected && <span className="cp-btn-blocked">BLOCKED</span>}
          </button>
        ))}
      </div>

      <div className="cp-notes">
        <p>
          {/* POST /api/control on Raspberry Pi / Jetson backend */}
          Commands are sent via <code>POST /api/control</code> to your robot backend.
          Implement handlers in your Python server for each command ID.
        </p>
      </div>
    </div>
  );
}
