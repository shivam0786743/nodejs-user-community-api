const express = require('express');
const router = express.Router();
const { users, communities } = require('../data/mockData');

// GET /communities/:id
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const community = communities.find(c => c.id === id);

  if (!community) {
    return res.status(404).json({ error: "Community not found" });
  }

  // Return community with full user info of members
  const membersWithDetails = community.members.map(memberId => {
    return users.find(user => user.id === memberId);
  }).filter(Boolean); // Remove any undefined values

  const communityWithMembers = {
    ...community,
    members: membersWithDetails
  };

  res.json(communityWithMembers);
});

module.exports = router;

