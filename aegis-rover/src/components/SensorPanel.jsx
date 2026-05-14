import "./SensorPanel.css";

const pct = (val, min, max) => Math.min(100, Math.max(0, ((val - min) / (max - min)) * 100));

const distColor = (d) => d < 0.8 ? "var(--red)" : d < 1.5 ? "var(--yellow)" : "var(--green)";
const loadColor = (l) => l > 80 ? "var(--red)" : l > 60 ? "var(--yellow)" : "var(--cyan)";
const tempColor = (t) => t > 70 ? "var(--red)" : t > 55 ? "var(--yellow)" : "var(--cyan)";
const imuColor  = (i) => i > 6.5 ? "var(--red)" : i > 4 ? "var(--yellow)" : "var(--green)";

function SensorRow({ label, value, unit, color, pctVal }) {
  return (
    <div className="sensor-row">
      <div className="sensor-row-top">
        <span className="sensor-label">{label}</span>
        <span className="sensor-val" style={{ color }}>{value.toFixed(2)}<span className="sensor-unit"> {unit}</span></span>
      </div>
      <div className="sensor-bar-bg">
        <div className="sensor-bar-fill" style={{ width: `${pctVal}%`, background: color }}></div>
      </div>
    </div>
  );
}

export default function SensorPanel({ simMode, setSimMode, sensors, addAlert }) {
  const { frontDist, leftDist, rightDist, imuImpact, motorLoad, temperature } = sensors;

  const handleToggle = (v) => {
    setSimMode(v);
    addAlert(v ? "Info" : "Warning",
      v ? "Simulation mode activated" : "Simulation mode deactivated",
      v ? "Sensor values are synthetic" : "Waiting for robot connection"
    );
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Sensor Health</span>
        <div className="toggle-wrap">
          <span className="toggle-label" style={{ color: simMode ? "var(--purple)" : "var(--text-muted)" }}>
            {simMode ? "SIM MODE" : "LIVE MODE"}
          </span>
          <label className="toggle">
            <input type="checkbox" checked={simMode} onChange={e => handleToggle(e.target.checked)} />
            <span className="toggle-slider"></span>
          </label>
        </div>
      </div>

      {simMode && (
        <div className="sensor-sim-banner">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="5,3 19,12 5,21 5,3"/>
          </svg>
          SIMULATION MODE — Synthetic sensor data. Not from real robot hardware.
        </div>
      )}

      {!simMode && (
        <div className="sensor-waiting">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(0,220,255,0.3)" strokeWidth="1">
            <circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>
          </svg>
          <p>Waiting for robot connection</p>
          <p className="sensor-waiting-hint">Enable Simulation Mode or connect a robot to view sensor data</p>
        </div>
      )}

      {simMode && (
        <div className="sensor-grid">
          <div className="sensor-section">
            <div className="sensor-section-title">Proximity Sensors</div>
            <SensorRow label="Front Distance" value={frontDist} unit="m" color={distColor(frontDist)} pctVal={pct(frontDist, 0, 5)} />
            <SensorRow label="Left Distance"  value={leftDist}  unit="m" color={distColor(leftDist)}  pctVal={pct(leftDist, 0, 5)} />
            <SensorRow label="Right Distance" value={rightDist} unit="m" color={distColor(rightDist)} pctVal={pct(rightDist, 0, 5)} />
          </div>
          <div className="sensor-section">
            <div className="sensor-section-title">System Sensors</div>
            <SensorRow label="IMU Impact"    value={imuImpact}   unit="g"  color={imuColor(imuImpact)}   pctVal={pct(imuImpact, 0, 10)} />
            <SensorRow label="Motor Load"    value={motorLoad}   unit="%"  color={loadColor(motorLoad)}  pctVal={motorLoad} />
            <SensorRow label="Temperature"   value={temperature} unit="°C" color={tempColor(temperature)} pctVal={pct(temperature, 20, 85)} />
          </div>
        </div>
      )}

      <p className="sensor-note">
        {/* Sensor data will arrive from GET /api/sensors on Raspberry Pi / Jetson backend */}
        Live data via <code>GET /api/sensors</code> from robot backend · Polled every 1s when connected
      </p>
    </div>
  );
}
