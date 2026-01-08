const express = require('express');
const router = express.Router();
const { users } = require('../data/mockData');

// GET /users
router.get('/', (req, res) => {
  res.json(users);
});

// POST /users
router.post('/', (req, res) => {
  const { name, role } = req.body;

  // Validation
  if (!name || typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ error: "Name is required and must be a non-empty string" });
  }

  if (!role || typeof role !== 'string' || role.trim() === '') {
    return res.status(400).json({ error: "Role is required and must be a non-empty string" });
  }

  // Generate new ID
  const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;

  const newUser = {
    id: newId,
    name: name.trim(),
    role: role.trim()
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

module.exports = router;

