const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const adminSchema = new Schema({
  name: { type: String, default: 'Admin' },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['superadmin','moderator'], default: 'superadmin' }
}, { timestamps: true });
module.exports = mongoose.model('Admin', adminSchema);
