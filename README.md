# EventOS AI – An AI-Powered Event Intelligence Platform for Mega Events

**EventOS AI** is an enterprise-grade AI Operating System designed for mega large-scale events (FIFA World Cup, Olympics, IPL, Concerts, Music Festivals, Conferences, Exhibitions). 

It combines Generative AI streaming, predictive crowd analytics, multi-role SaaS dashboards, emergency response triage, sustainability tracking, and multilingual announcement generation into one production-ready web application.

---

## 🌟 Key Features & 15 Core Modules

1. **AI Personal Event Planner**: Custom itinerary synthesis taking into account group size, elderly/wheelchair needs, food preferences, transit mode, and event timing.
2. **Smart Navigation & Interactive Map**: 2D visual SVG venue topology map with real-time gate occupancy colors, turnstile wait times, pathfinding overlays, and accessible ramp routes.
3. **Crowd Intelligence Dashboard**: Live telemetry simulation, gate throughput charts, restroom queue gauges, and congestion forecasts.
4. **AI Food & Merchandise Assistant**: Dietary filterable stall finder with walk times, live POS queue estimates, and dietary badges.
5. **Emergency AI Assistant**: 1-Touch emergency triage protocols (Medical, Fire, Lost Child, Threat, Evacuation) generating immediate action steps and safe routes.
6. **Accessibility Assistant**: 100% barrier-free guidance for wheelchair users, seniors, hearing & vision impaired visitors with audio text-to-speech reading.
7. **Smart Live Notifications Feed**: Real-time push alert toast simulation ("Leave now to avoid crowd", "Gate B divert").
8. **Context-Aware AI Copilot Chatbot**: Event-wide reasoning engine understanding schedule, crowd, weather, food, and transit in a single answer.
9. **Organizer Command Control Center**: Operational dashboard with live gate telemetry, turnstile scanner error rates, and active incident tracking.
10. **AI Predictive Analytics**: Machine learning forecasting (Crowd spikes, Food demand curves, Parking saturation, Exit bottlenecks) paired with explicit "WHY" explanations.
11. **AI Announcement Generator**: Multilingual & multi-tone announcement synthesizer (Formal, Urgent, Friendly, Mobile Push, 4 language translations) with Text-to-Speech audio reader.
12. **Security Intelligence Hub**: Real-time incident triage feed, priority risk scoring, CCTV lock-on metrics, and guard unit dispatch recommendations.
13. **Vendor Intelligence Portal**: Concession demand forecasting, stock shortage alerts, and peak-hour staffing advice.
14. **Sustainability Dashboard**: Real-time carbon footprint metrics, solar grid ratio, zero-waste diversion rate, and AI eco optimization tips.
15. **AI Post-Event Executive Report**: Comprehensive executive report generator with printable export to PDF mode.

---

## 🏗️ Architecture & Technology Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, Lucide Icons, Recharts, Framer Motion.
- **Backend**: Node.js, Express.js, CORS, Helmet, Morgan, Rate Limiting, OpenAI SDK integration, SSE Streaming Engine.
- **AI Architecture**: 7 Specialized Agents (Visitor, Crowd, Emergency, Security, Vendor, Sustainability, Communication) orchestrated with server-sent event streaming and high-fidelity fallback capabilities.
- **Containerization**: Multi-stage `Dockerfile`, `docker-compose.yml`, ready for AWS App Runner or Docker Desktop.

---

## 🚀 Local Quickstart Instructions

### 1. Install Dependencies & Start Server
```bash
# Terminal 1: Backend Server (Port 5000)
cd server
npm install
npm run dev
```

### 2. Start Client Web Application
```bash
# Terminal 2: Frontend Client (Port 5173)
cd client
npm install
npm run dev
```

Access the platform at: `http://localhost:5173`

---

## 🐳 Docker Deployment

### Launch with Docker Compose
```bash
docker-compose up --build
```

Access the containerized platform at: `http://localhost:5000`

---

## ☁️ AWS App Runner Deployment Guide

1. **Push Container to Amazon ECR**:
   ```bash
   aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <YOUR_AWS_ACCOUNT_ID>.dkr.ecr.us-east-1.amazonaws.com
   docker build -t eventos-ai .
   docker tag eventos-ai:latest <YOUR_AWS_ACCOUNT_ID>.dkr.ecr.us-east-1.amazonaws.com/eventos-ai:latest
   docker push <YOUR_AWS_ACCOUNT_ID>.dkr.ecr.us-east-1.amazonaws.com/eventos-ai:latest
   ```
2. **Create AWS App Runner Service**:
   - Source: ECR Repository (`eventos-ai:latest`)
   - Port: `5000`
   - Environment Variables:
     - `PORT=5000`
     - `OPENAI_API_KEY=<your_api_key>`
3. Deploy! App Runner handles auto-scaling, SSL termination, and continuous health checks.
