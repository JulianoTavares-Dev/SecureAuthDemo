const express = require('express');
const router = express.Router();

router.get('/dashboard', (req, res) => {
  res.send('Protected dashboard (not yet implemented)');
});

module.exports = router;
