require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth');
const portfolioRoutes = require('./routes/portfolios');

const app = express();
app.use(cors());
app.use(express.json());

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/ai_portfolio';
let dbConnected = false;
mongoose.connect(MONGO).then(()=> { dbConnected = true; console.log('MongoDB connected') }).catch(err => { dbConnected = false; console.error('MongoDB connection failed:', err.message) });

// expose simple health endpoint
app.get('/health', (req, res) => {
	res.json({ ok: true, dbConnected });
});

// also expose under /api for dev proxy compatibility
app.get('/api/health', (req, res) => {
	res.json({ ok: true, dbConnected });
});

app.use('/api/auth', authRoutes);
app.use('/api/portfolios', portfolioRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log('Server listening on', PORT));
