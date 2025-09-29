const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const permit = require('../middleware/roles');
const gp = require('../controllers/gatepassController');

router.post('/request', auth, permit('student'), gp.createRequest);
router.get('/my', auth, gp.getMyRequests);
router.get('/pending', auth, permit('tutor','warden','hod','security'), gp.getPendingForApprover);
router.post('/approve/:id', auth, permit('tutor','warden','hod'), gp.approveOrReject);
router.post('/verify/:id', auth, permit('security'), gp.securityVerify);

module.exports = router;
