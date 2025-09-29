const Gatepass = require('../models/Gatepass');
const ApprovalLog = require('../models/ApprovalLog');
const User = require('../models/User');

exports.createRequest = async (req, res) => {
  try {
    const { reason, destination, departAt, returnAt } = req.body;
    const student = req.user;
    const newGP = new Gatepass({
      student: student._id,
      studentSnapshot: {
        name: student.name, rollNumber: student.rollNumber, hostelBlock: student.hostelBlock, roomNumber: student.roomNumber
      },
      parentSnapshot: student.parent,
      reason, destination,
      departAt, returnAt,
      approvals: [
        { byRole: 'tutor', status: 'pending' },
        { byRole: 'warden', status: 'pending' },
        { byRole: 'hod', status: 'pending' }
      ],
      status: 'in-review'
    });
    await newGP.save();
    res.json(newGP);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.getMyRequests = async (req, res) => {
  const gps = await Gatepass.find({ student: req.user._id }).sort({ createdAt: -1 });
  res.json(gps);
};

exports.getPendingForApprover = async (req, res) => {
  const role = req.user.role;
  let pending;
  if (role === 'security') {
    pending = await Gatepass.find({ status: 'approved' }).populate('student', 'name rollNumber hostelBlock roomNumber');
  } else {
    pending = await Gatepass.find({ 'approvals.byRole': role, 'approvals.status': 'pending' })
      .populate('student', 'name rollNumber hostelBlock roomNumber');
  }
  res.json(pending);
};

exports.approveOrReject = async (req, res) => {
  const { id } = req.params;
  const { action, comment } = req.body;
  const role = req.user.role;

  const gp = await Gatepass.findById(id);
  if (!gp) return res.status(404).json({ msg: 'Gatepass not found' });

  const approval = gp.approvals.find(a => a.byRole === role);
  if (!approval) return res.status(400).json({ msg: 'No approval step for this role' });
  if (approval.status !== 'pending') return res.status(400).json({ msg: 'Already processed' });

  approval.status = action;
  approval.byUser = req.user._id;
  approval.comment = comment;
  approval.date = Date.now();

  if (action === 'rejected') {
    gp.status = 'rejected';
  } else {
    const stillPending = gp.approvals.some(a => a.status === 'pending');
    if (!stillPending) gp.status = 'approved';
  }

  await gp.save();
  await ApprovalLog.create({ gatepass: gp._id, actionBy: req.user._id, role, action, comment });
  res.json(gp);
};

exports.securityVerify = async (req, res) => {
  const { id } = req.params;
  const { type } = req.body;
  const gp = await Gatepass.findById(id);
  if (!gp) return res.status(404).json({ msg: 'Gatepass not found' });
  if (gp.status !== 'approved') return res.status(400).json({ msg: 'Gatepass not approved' });

  if (!gp.securityVerified) gp.securityVerified = {};
  if (type === 'exit') {
    gp.securityVerified.exitTime = new Date();
    gp.securityVerified.verifiedBy = req.user._id;
  } else if (type === 'entry') {
    gp.securityVerified.entryTime = new Date();
    gp.status = 'completed';
  }
  await gp.save();
  await ApprovalLog.create({ gatepass: gp._id, actionBy: req.user._id, role: 'security', action: `verified-${type}` });
  res.json(gp);
};
