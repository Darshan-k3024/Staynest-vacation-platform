// node scripts/seedAdmin.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');

const MONGO = process.env.MONGO_URL || 'mongodb://localhost:27017/your-db-name';

async function seed() {
  await mongoose.connect(MONGO);
  const email = process.env.SEED_ADMIN_EMAIL || 'admin@example.com';
  const exists = await Admin.findOne({ email });
  if (exists) {
    console.log('Admin exists:', email);
    process.exit(0);
  }
  const hashed = await bcrypt.hash(process.env.SEED_ADMIN_PASSWORD || 'password123', 10);
  const a = new Admin({ name: 'Site Admin', email, password: hashed });
  await a.save();
  console.log('Seeded admin ->', email, 'password:', process.env.SEED_ADMIN_PASSWORD || 'password123');
  process.exit(0);
}
seed().catch(e => { console.error(e); process.exit(1); });
