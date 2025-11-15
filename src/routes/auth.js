const express = require('express');
const router = express.Router();

router.get('/', (req, res) => res.send('SecureAuthDemo running. Visit /register or /login when implemented.'));
router.get('/register', (req, res) => res.send('Register page placeholder'));
router.get('/login', (req, res) => res.send('Login page placeholder'));

module.exports = router;
