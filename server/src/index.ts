import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import contactRouter from './routes/contact';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Behind a proxy (Render/Railway/Nginx) so rate-limit reads the real client IP.
app.set('trust proxy', 1);

// Allowed CORS origins — comma-separated list via CORS_ORIGIN, defaults to local dev.
// e.g. CORS_ORIGIN=https://classicdesigns.in,https://www.classicdesigns.in
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

// Security headers
app.use(helmet());

// Middleware
app.use(cors({
  origin: (origin, callback) => {
    // Allow non-browser requests (no origin) and any explicitly allowed origin.
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error(`Origin ${origin} not allowed by CORS`));
  },
  methods: ['GET', 'POST'],
  credentials: true,
}));

// Cap request body size to blunt payload-based abuse.
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(morgan('dev'));

// Throttle the public contact endpoint to curb spam / brute force.
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: 'Too many requests. Please try again later.' },
});

// Routes
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    business: "Classic Design's",
    location: 'Karur, Tamil Nadu',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/contact', contactLimiter, contactRouter);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log('\n========================================');
  console.log(`◆ Classic Design's — Server`);
  console.log(`  Running on http://localhost:${PORT}`);
  console.log(`  Health: http://localhost:${PORT}/api/health`);
  console.log('========================================\n');
});
