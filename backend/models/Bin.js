const mongoose = require('mongoose');

const binSchema = new mongoose.Schema({
  binId: { type: String, required: true, unique: true },
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  locationName: String,
  capacity: { type: Number, required: true }, // in Liters
  fillLevel: { type: Number, default: 0 }, // in percentage
  status: { 
    type: String, 
    enum: ['normal', 'warning', 'critical'], 
    default: 'normal' 
  },
  lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Bin', binSchema);
