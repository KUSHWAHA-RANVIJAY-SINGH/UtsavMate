// server.js – Express entry point for Wedding Platform API
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const compression = require('compression');
const connectDB = require('./config/db');

// Connect to MongoDB
connectDB();

const app = express();

// ── Middleware ──────────────────────────────────────────────
app.use(compression());
app.use(cors());
app.use(express.json());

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
         res.status(500).json({ message: 'Internal server error', error: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
         console.log(`🚀  Server running on http://localhost:${PORT}`);
});
