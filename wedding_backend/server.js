// server.js – Express entry point for Wedding Platform API
require('dotenv').config();
if (process.env.NEW_RELIC_LICENSE_KEY) {
         require('newrelic');
}
const express = require('express');
const cors = require('cors');
const compression = require('compression');
const connectDB = require('./config/db');

// Connect to MongoDB
connectDB();

const app = express();
app.set('trust proxy', 1);

const defaultOrigins = [
         'http://localhost:3000',
         'http://127.0.0.1:3000',
         'http://localhost:5173',
         'http://127.0.0.1:5173',
         'https://utsavmate.in',
         'https://www.utsavmate.in',
         'https://vendor.utsavmate.in',
];

const configuredOrigins = (process.env.CORS_ORIGINS || '')
         .split(',')
         .map((o) => o.trim())
         .filter(Boolean);

const allowedOrigins = new Set([...defaultOrigins, ...configuredOrigins]);

// ── Security Headers & Middleware ───────────────────────────
app.disable('x-powered-by');
app.use((req, res, next) => {
         res.setHeader('X-Content-Type-Options', 'nosniff');
         res.setHeader('X-Frame-Options', 'SAMEORIGIN');
         res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
         next();
});
app.use(compression());
app.use(
         cors({
                  origin: (origin, callback) => {
                           // Allow non-browser / server-to-server requests (SSR, curl, health checks)
                           if (!origin) return callback(null, true);
                           if (
                                    allowedOrigins.has(origin) ||
                                    /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin) ||
                                    /^http:\/\/192\.168\.\d+\.\d+(:\d+)?$/.test(origin)
                           ) {
                                    return callback(null, true);
                           }
                           return callback(new Error('Not allowed by CORS'));
                  },
                  credentials: true,
         })
);
app.use(express.json({ limit: '1mb' }));

// ── Routes ──────────────────────────────────────────────────
app.use('/api/vendors', require('./routes/vendors'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/upload', require('./routes/uploadRoutes'));
app.use('/api/reviews', require('./routes/reviewRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));

app.use('/api/contact', require('./routes/contactRoutes'));
app.use('/api/leads', require('./routes/leads'));
app.use('/api/global-leads', require('./routes/globalLeads'));
app.use('/api/card-design-request', require('./routes/cardRequestRoutes'));

// ── Health Check ────────────────────────────────────────────
app.get('/', (req, res) => {
         res.json({ message: '🎊 Wedding Platform API is running!', status: 'ok' });
});

// ── 404 Handler ─────────────────────────────────────────────
app.use((req, res) => {
         res.status(404).json({ message: 'Route not found' });
});

// ── Global Error Handler ────────────────────────────────────
app.use((err, req, res, next) => {
         console.error(err.stack);
         const statusCode = err.message === 'Not allowed by CORS' ? 403 : 500;
         res.status(statusCode).json({
                  message: statusCode === 403 ? 'Origin not allowed' : 'Internal server error',
                  ...(process.env.NODE_ENV !== 'production' ? { error: err.message } : {}),
         });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
         console.log(`🚀  Server running on http://localhost:${PORT}`);
});
