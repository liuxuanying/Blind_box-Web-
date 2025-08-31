const mongoose = require('mongoose');
const showSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  blindBoxId: mongoose.Schema.Types.ObjectId,
  content: String,
  images: [String],
  createdAt: Date
});
module.exports = mongoose.model('Show', showSchema); 