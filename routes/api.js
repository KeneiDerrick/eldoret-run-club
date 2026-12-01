const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/events', async (req, res) => {
  try { const [rows] = await db.query('SELECT * FROM events ORDER BY event_date ASC'); res.json(rows); }
  catch (e) { res.status(500).json({error:'Could not load events'}); }
});
router.post('/join', async (req, res) => {
  const {name, email, phone, running_level} = req.body;
  if (!name || !email || !phone) return res.status(400).json({error:'Name, email and phone are required.'});
  try {
    await db.query('INSERT INTO members (name,email,phone,running_level) VALUES (?,?,?,?)', [name,email,phone,running_level || 'Beginner']);
    res.status(201).json({message:'Welcome to the community! Your registration has been received.'});
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({error:'That email is already registered.'});
    res.status(500).json({error:'Registration failed. Please try again.'});
  }
});
router.post('/events/:id/register', async (req, res) => {
  const {name,email,phone} = req.body;
  if (!name || !email || !phone) return res.status(400).json({error:'Please fill in all fields.'});
  try {
    await db.query('INSERT INTO event_registrations (event_id,name,email,phone) VALUES (?,?,?,?)',[req.params.id,name,email,phone]);
    res.status(201).json({message:'You are registered for this event!'});
  } catch(e) { res.status(500).json({error:'Could not register for event.'}); }
});
module.exports = router;
