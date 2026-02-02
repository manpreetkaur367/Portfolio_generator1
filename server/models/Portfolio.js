const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: String,
  description: String,
  tech: [String],
  github: String,
  image: String
});

const PortfolioSchema = new mongoose.Schema({
  // allow ObjectId for real users, but also allow string for guest/dev flows
  userId: { type: mongoose.Schema.Types.Mixed },
  name: String,
  role: String,
  about: String,
  skills: [String],
  projects: [ProjectSchema],
  education: [Object],
  experience: [Object],
  contact: Object,
  theme: { type: Object, default: () => ({ mode: 'light', color: '#2563eb' }) }
}, { timestamps: true });

module.exports = mongoose.model('Portfolio', PortfolioSchema);
