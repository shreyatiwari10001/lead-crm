const express = require('express');
const router = express.Router();
const { pool } = require('../db');

// Validation helper
const validateLead = (name, phone, source) => {
  const errors = [];
  if (!name || name.trim().length < 2)
    errors.push('Name must be at least 2 characters');
  if (!phone || !/^[0-9+\-\s()]{7,15}$/.test(phone.trim()))
    errors.push('Phone must be a valid number (7–15 digits)');
  if (!['Call', 'WhatsApp', 'Field'].includes(source))
    errors.push('Source must be Call, WhatsApp, or Field');
  return errors;
};

// GET /api/leads — get all leads with optional search & filter
router.get('/', async (req, res) => {
  try {
    const { search, status, source } = req.query;

    let query = 'SELECT * FROM leads WHERE 1=1';
    const params = [];
    let idx = 1;

    if (search) {
      query += ` AND (name ILIKE $${idx} OR phone ILIKE $${idx})`;
      params.push(`%${search}%`);
      idx++;
    }
    if (status) {
      query += ` AND status = $${idx}`;
      params.push(status);
      idx++;
    }
    if (source) {
      query += ` AND source = $${idx}`;
      params.push(source);
      idx++;
    }

    query += ' ORDER BY created_at DESC';

    const result = await pool.query(query, params);
    res.json({ success: true, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/leads/stats — dashboard stats
router.get('/stats', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        COUNT(*) AS total,
        COUNT(*) FILTER (WHERE status = 'Interested') AS interested,
        COUNT(*) FILTER (WHERE status = 'Not Interested') AS not_interested,
        COUNT(*) FILTER (WHERE status = 'Converted') AS converted,
        COUNT(*) FILTER (WHERE source = 'Call') AS from_call,
        COUNT(*) FILTER (WHERE source = 'WhatsApp') AS from_whatsapp,
        COUNT(*) FILTER (WHERE source = 'Field') AS from_field
      FROM leads
    `);
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/leads — add a new lead
router.post('/', async (req, res) => {
  try {
    const { name, phone, source, notes } = req.body;
    const errors = validateLead(name, phone, source);
    if (errors.length) return res.status(400).json({ success: false, errors });

    const result = await pool.query(
      `INSERT INTO leads (name, phone, source, notes)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [name.trim(), phone.trim(), source, notes?.trim() || null]
    );
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PATCH /api/leads/:id/status — update lead status
router.patch('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['Interested', 'Not Interested', 'Converted'].includes(status))
      return res.status(400).json({ success: false, message: 'Invalid status value' });

    const result = await pool.query(
      `UPDATE leads SET status = $1 WHERE id = $2 RETURNING *`,
      [status, id]
    );
    if (!result.rows.length)
      return res.status(404).json({ success: false, message: 'Lead not found' });

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/leads/:id — delete a lead
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM leads WHERE id = $1 RETURNING *', [id]);
    if (!result.rows.length)
      return res.status(404).json({ success: false, message: 'Lead not found' });

    res.json({ success: true, message: 'Lead deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
