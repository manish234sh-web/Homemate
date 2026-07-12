// Schema logic for User registration/login
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Needs hashing before save
  role: { type: String, enum: ['student', 'vendor', 'admin'], default: 'student' },
  isApproved: { type: Boolean, default: false }, // For vendors
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);