const mongoose = require('mongoose');
const blindBoxSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  image: String,
  items: [{
    name: String,
    rarity: String,
    weight: Number
  }]
}, { toJSON: { virtuals: true }, toObject: { virtuals: true } });
module.exports = mongoose.model('BlindBox', blindBoxSchema); 