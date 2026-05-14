# 🤖 Aegis Rover — Command & Control Dashboard

A professional real-time robotics dashboard built with React + Vite. Features live browser APIs, simulation mode, and a full robot connection framework ready for Raspberry Pi / Jetson Nano backends.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
# or
npm start

# Opens at http://localhost:3000
```

---

## 📋 Features

### ✅ Live Browser APIs
| Feature | API Used | Notes |
|---------|----------|-------|
| Device Battery | `navigator.getBattery()` | Click "Enable Device Status" |
| Camera Feed | `navigator.mediaDevices.getUserMedia()` | Click "Start Camera" |
| Network Status | `navigator.onLine` + events | Auto-detected |
| Live Clock | `Date` + `setInterval` | Updates every second |

### ✅ Simulation Mode
Toggle in **Sensor Health** panel to generate synthetic:
- Front / Left / Right proximity distances
- IMU impact level (g-force)
- Motor load percentage
- Temperature (°C)

Threat level updates automatically based on sensor rules.

### ✅ Robot Connection Panel
Enter your robot's:
- IP Address (e.g. `192.168.1.10`)
- Port (e.g. `5000`)
- Connection type: **REST API** or **WebSocket**

The dashboard will:
- **REST mode**: Poll `/api/status` and `/api/sensors` every 1s, `/api/alerts` every 2s
- **WebSocket mode**: Open persistent `ws://` connection

### ✅ Control Panel
7 operator commands — all gated on robot connection status:
- Start / Stop Patrol
- Emergency Stop
- Return to Base
- Enable / Disable Manual Mode
- Capture Snapshot

---

## 🔌 Backend Integration (Raspberry Pi / Jetson)

Create a Python server with these endpoints:

```python
# Flask example — robot_server.py

from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/api/status')
def status():
    return jsonify({
        "uptime": 123,
        "mode": "autonomous",
        "motors": "active"
    })

@app.route('/api/sensors')
def sensors():
    # Read from your actual sensors here
    return jsonify({
        "frontDist": 2.1,
        "leftDist": 1.8,
        "rightDist": 3.0,
        "imuImpact": 0.3,
        "motorLoad": 45,
        "temperature": 38
    })

@app.route('/api/alerts')
def alerts():
    return jsonify([])

@app.route('/api/control', methods=['POST'])
def control():
    cmd = request.json.get('command')
    # Handle: START_PATROL, STOP_PATROL, EMERGENCY_STOP,
    #         RETURN_TO_BASE, ENABLE_MANUAL, DISABLE_MANUAL, CAPTURE_SNAPSHOT
    print(f"Command received: {cmd}")
    return jsonify({"status": "ok", "message": f"Command {cmd} acknowledged"})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
```

Install and run:
```bash
pip install flask flask-cors
python3 robot_server.py
```

Then in the dashboard, enter:
- IP: `<your-pi-ip>` (find with `hostname -I`)
- Port: `5000`
- Type: `REST API`
- Click **Connect**

---

## 🏗️ Project Structure

```
aegis-rover/
├── src/
│   ├── App.jsx                  # Root component, shared state
│   ├── App.css                  # Global dark theme styles
│   ├── main.jsx                 # React entry point
│   └── components/
│       ├── Header.jsx/css       # Title bar, clock, status
│       ├── StatusCards.jsx/css  # 6-card summary row
│       ├── CameraPanel.jsx/css  # Live camera + snapshot
│       ├── BatteryPanel.jsx/css # Device battery (real API)
│       ├── RobotConnection.jsx/css # IP/port/type + connect
│       ├── ControlPanel.jsx/css # 7 operator commands
│       ├── SensorPanel.jsx/css  # Sensors + simulation toggle
│       ├── ThreatEngine.jsx/css # Threat level evaluation
│       ├── AlertFeed.jsx/css    # Live alert log
│       └── FutureIntegration.jsx/css # Roadmap notes
├── index.html
├── vite.config.js
└── package.json
```

---

## 🛠️ Tech Stack

- **React 18** — Hooks (useState, useEffect, useRef, useCallback)
- **Vite 5** — Fast dev server and bundler
- **Pure CSS** — Custom dark futuristic theme (no Tailwind dependency needed)
- **Browser APIs** — Battery, Camera, Navigator, Events
- **Fonts** — Orbitron (display), Exo 2 (body), Share Tech Mono (code)

---

## 📡 WebSocket Protocol (Phase 2)

When your backend supports WebSocket, send JSON frames:
```json
{
  "sensors": {
    "frontDist": 1.2,
    "leftDist": 2.5,
    "rightDist": 3.1,
    "imuImpact": 0.8,
    "motorLoad": 55,
    "temperature": 42
  },
  "alert": {
    "severity": "Warning",
    "event": "Obstacle detected",
    "action": "Speed reduced"
  }
}
```

---

## 📱 Mobile Support

The dashboard is fully responsive:
- Status cards stack on mobile
- Sensor grid collapses to 1 column
- Alert feed hides the "Action Taken" column on small screens
- Header adapts to 2-row layout

---

*Built for Aegis Rover Project — AEG-001*
