const mongoose = require('mongoose');
const orderSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  blindBoxId: mongoose.Schema.Types.ObjectId,
  status: String,
  createdAt: Date
});
module.exports = mongoose.model('Order', orderSchema); 