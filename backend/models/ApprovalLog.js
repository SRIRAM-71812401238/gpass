const mongoose = require('mongoose');

const ApprovalLogSchema = new mongoose.Schema({
  gatepass: { type: mongoose.Schema.Types.ObjectId, ref: 'Gatepass' },
  actionBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  role: String,
  action: String,
  comment: String,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ApprovalLog', ApprovalLogSchema);
