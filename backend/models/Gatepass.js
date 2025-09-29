const mongoose = require('mongoose');

const Approval = new mongoose.Schema({
  byRole: { type: String, enum: ['tutor','warden','hod'], required: true },
  byUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['pending','approved','rejected'], default: 'pending' },
  comment: String,
  date: { type: Date, default: Date.now }
});

const GatepassSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  studentSnapshot: { type: Object },
  parentSnapshot: { type: Object },
  reason: { type: String, required: true },
  destination: { type: String },
  departAt: { type: Date, required: true },
  returnAt: { type: Date },
  status: { type: String, enum: ['pending','in-review','approved','rejected','completed'], default: 'pending' },
  approvals: [Approval],
  securityVerified: {
    exitTime: Date,
    entryTime: Date,
    verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Gatepass', GatepassSchema);
