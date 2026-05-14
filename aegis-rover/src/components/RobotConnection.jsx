import "./RobotConnection.css";

export default function RobotConnection({
  robotIP, setRobotIP, robotPort, setRobotPort,
  connType, setConnType, connStatus,
  getEndpoint, onConnect, onDisconnect,
}) {
  const statusColor =
    connStatus === "Connected" ? "rc-green" :
    connStatus === "Connecting" ? "rc-yellow" :
    connStatus === "Failed" ? "rc-red" : "rc-gray";

  const endpoint = connType === "REST"
    ? `http://${robotIP}:${robotPort}/api/status`
    : `ws://${robotIP}:${robotPort}/ws`;

  const canConnect = connStatus === "Not Connected" || connStatus === "Failed";
  const isConnected = connStatus === "Connected" || connStatus === "Connecting";

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Connect Robot</span>
        <span className={`badge ${connStatus === "Connected" ? "badge-green" : connStatus === "Connecting" ? "badge-yellow" : connStatus === "Failed" ? "badge-red" : "badge-gray"}`}>
          <span className={`dot ${connStatus === "Connected" ? "dot-green" : connStatus === "Connecting" ? "dot-yellow" : connStatus === "Failed" ? "dot-red" : "dot-gray"}`}></span>
          {connStatus}
        </span>
      </div>

      <div className="rc-grid">
        <div className="form-group">
          <label className="form-label">Robot IP Address</label>
          <input
            type="text"
            value={robotIP}
            onChange={e => setRobotIP(e.target.value)}
            placeholder="192.168.1.10"
            disabled={isConnected}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Port</label>
          <input
            type="number"
            value={robotPort}
            onChange={e => setRobotPort(e.target.value)}
            placeholder="5000"
            disabled={isConnected}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Connection Type</label>
          <select value={connType} onChange={e => setConnType(e.target.value)} disabled={isConnected}>
            <option value="REST">REST API (HTTP Polling)</option>
            <option value="WebSocket">WebSocket (Real-time)</option>
          </select>
        </div>
      </div>

      {/* Endpoint preview */}
      <div className="rc-endpoint">
        <span className="rc-ep-label">Endpoint Preview</span>
        <code className="rc-ep-value">{endpoint}</code>
      </div>

      {/* API routes */}
      {connType === "REST" && (
        <div className="rc-routes">
          <span className="rc-routes-label">Polling Routes</span>
          <div className="rc-route"><span className="rc-method">GET</span><code>/api/status</code><span className="rc-interval">every 1s</span></div>
          <div className="rc-route"><span className="rc-method">GET</span><code>/api/sensors</code><span className="rc-interval">every 1s</span></div>
          <div className="rc-route"><span className="rc-method">GET</span><code>/api/alerts</code><span className="rc-interval">every 2s</span></div>
          <div className="rc-route"><span className="rc-method rc-post">POST</span><code>/api/control</code><span className="rc-interval">on command</span></div>
        </div>
      )}
      {connType === "WebSocket" && (
        <div className="rc-routes">
          <span className="rc-routes-label">WebSocket Events</span>
          <div className="rc-route"><span className="rc-method">ON</span><code>open</code><span className="rc-interval">→ Connected</span></div>
          <div className="rc-route"><span className="rc-method">ON</span><code>message</code><span className="rc-interval">→ Parse sensor/alert</span></div>
          <div className="rc-route"><span className="rc-method rc-post">ON</span><code>close/error</code><span className="rc-interval">→ Reconnect</span></div>
        </div>
      )}

      {/* Buttons */}
      <div className="rc-actions">
        {canConnect && (
          <button className="btn btn-green" onClick={onConnect}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
            Connect
          </button>
        )}
        {isConnected && (
          <button className="btn btn-red" onClick={onDisconnect}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
            Disconnect
          </button>
        )}
        {connStatus === "Connecting" && (
          <span className="rc-connecting-hint">Connecting to robot…</span>
        )}
      </div>

      {connStatus === "Failed" && (
        <div className="rc-error-banner">
          ⚠ Connection failed. Check that your robot is online at {robotIP}:{robotPort} and the server is running.
        </div>
      )}

      <p className="rc-note">
        {/* Raspberry Pi / Jetson integration point */}
        Backend: Run <code>python3 server.py</code> on your Raspberry Pi / Jetson Nano and ensure the device is on the same network.
      </p>
    </div>
  );
}
