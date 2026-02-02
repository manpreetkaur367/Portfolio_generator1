const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Portfolio = require('../models/Portfolio');
const mongoose = require('mongoose');

// simple in-memory store fallback
const memoryStore = {} // userId -> [portfolios]

const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

function auth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    // No token provided — use a guest user id so dev flows work without auth.
    req.userId = 'guest'
    return next();
  }
  const token = authHeader.split(' ')[1];
  try {
    const data = jwt.verify(token, JWT_SECRET);
    req.userId = data.id;
    next();
  } catch (e) {
    // If token invalid, fallback to guest to avoid blocking in dev.
    req.userId = 'guest'
    next();
  }
}

// Create portfolio
router.post('/', auth, async (req, res) => {
  const body = req.body;
  if (mongoose.connection.readyState) {
    try{
      const p = await Portfolio.create(Object.assign({}, body, { userId: req.userId }));
      return res.json(p);
    }catch(err){
      console.error('DB create failed, falling back to memory', err.message)
    }
  }
  const entry = Object.assign({ _id: Date.now().toString() }, body, { userId: req.userId });
  memoryStore[req.userId] = memoryStore[req.userId] || [];
  memoryStore[req.userId].push(entry);
  res.json(entry);
});

// Read portfolios for user
router.get('/', auth, async (req, res) => {
  if (mongoose.connection.readyState) {
    try{
      const list = await Portfolio.find({ userId: req.userId });
      return res.json(list);
    }catch(err){ console.error('DB read failed', err.message) }
  }
  res.json(memoryStore[req.userId] || []);
});

// Read single portfolio by id
router.get('/:id', auth, async (req, res) => {
  const id = req.params.id;
  if (mongoose.connection.readyState) {
    try{
      const p = await Portfolio.findOne({ _id: id, userId: req.userId });
      if (!p) return res.status(404).json({ message: 'Not found' });
      return res.json(p);
    }catch(err){ console.error('DB single read failed', err.message) }
  }
  const list = memoryStore[req.userId] || [];
  const found = list.find(x => x._id === id || x.id === id);
  if (!found) return res.status(404).json({ message: 'Not found' });
  res.json(found);
});

// Update
router.put('/:id', auth, async (req, res) => {
  const id = req.params.id;
  if (mongoose.connection.readyState) {
    try{
      const p = await Portfolio.findOneAndUpdate({ _id: id, userId: req.userId }, req.body, { new: true });
      return res.json(p);
    }catch(err){ console.error('DB update failed', err.message) }
  }
  const list = memoryStore[req.userId] || [];
  const idx = list.findIndex(x=>x._id===id);
  if (idx===-1) return res.status(404).json({ message: 'Not found' });
  list[idx] = Object.assign(list[idx], req.body);
  res.json(list[idx]);
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  const id = req.params.id;
  if (mongoose.connection.readyState) {
    try{ await Portfolio.deleteOne({ _id: id, userId: req.userId }); return res.json({ ok: true }); }catch(err){ console.error('DB delete failed', err.message) }
  }
  memoryStore[req.userId] = (memoryStore[req.userId] || []).filter(x=>x._id!==id);
  res.json({ ok: true });
});

// AI helper endpoint (re-write text). Optional: requires OPENAI_API_KEY
router.post('/ai/refine', auth, async (req, res) => {
  const { text } = req.body;
  const key = process.env.OPENAI_API_KEY;
  if (!key) return res.status(400).json({ message: 'AI not configured' });
  const fetch = require('node-fetch');
  try {
    const prompt = `Refine the following text to be professional and concise:\n\n${text}`;
    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({ model: 'gpt-3.5-turbo', messages: [{ role: 'user', content: prompt }], max_tokens: 300 })
    });
    const data = await r.json();
    const content = data.choices?.[0]?.message?.content || '';
    res.json({ text: content });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

module.exports = router;
