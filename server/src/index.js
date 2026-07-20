import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import { handleStreamResponse } from './agents/orchestrator.js';
import { getTelemetryData } from './services/telemetryService.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security & Middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(morgan('dev'));

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  message: { error: 'Too many requests from this IP, please try again later.' }
});
app.use('/api/', limiter);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    system: 'EventOS AI Intelligence Platform',
    timestamp: new Date().toISOString(),
    openaiConfigured: Boolean(process.env.OPENAI_API_KEY)
  });
});

// Telemetry Data API
app.get('/api/telemetry', (req, res) => {
  res.json(getTelemetryData());
});

// Telemetry SSE Stream
app.get('/api/telemetry/stream', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const interval = setInterval(() => {
    res.write(`data: ${JSON.stringify(getTelemetryData())}\n\n`);
  }, 3000);

  req.on('close', () => {
    clearInterval(interval);
  });
});

// LLM AI Streaming Endpoints
app.post('/api/plan-event', (req, res) => {
  handleStreamResponse(res, 'plan', req.body);
});

app.post('/api/chat', (req, res) => {
  handleStreamResponse(res, 'chat', req.body);
});

app.post('/api/navigation', (req, res) => {
  handleStreamResponse(res, 'navigation', req.body);
});

app.post('/api/announcement', (req, res) => {
  handleStreamResponse(res, 'announcement', req.body);
});

app.post('/api/multilingual', (req, res) => {
  handleStreamResponse(res, 'multilingual', req.body);
});

app.post('/api/report', (req, res) => {
  handleStreamResponse(res, 'report', req.body);
});

app.post('/api/emergency', (req, res) => {
  handleStreamResponse(res, 'emergency', req.body);
});

app.post('/api/sustainability', (req, res) => {
  handleStreamResponse(res, 'sustainability', req.body);
});

app.post('/api/vendor', (req, res) => {
  handleStreamResponse(res, 'vendor', req.body);
});

app.post('/api/security', (req, res) => {
  handleStreamResponse(res, 'security', req.body);
});

app.post('/api/food', (req, res) => {
  handleStreamResponse(res, 'food', req.body);
});

// Start Server
app.listen(PORT, () => {
  console.log(`===================================================`);
  console.log(`🚀 EventOS AI Backend Server Running on Port ${PORT}`);
  console.log(`🌐 API Endpoint: http://localhost:${PORT}/api/health`);
  console.log(`===================================================`);
});
