const express = require('express');
const router = express.Router();
// Placeholder admin route - extend as needed
router.get('/health', (req, res) => res.json({ ok: true }));
module.exports = router;
