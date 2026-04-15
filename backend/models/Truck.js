const mongoose = require('mongoose');

const truckSchema = new mongoose.Schema({
  truckId: { type: String, required: true, unique: true },
  driverName: String,
  currentLocation: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  activeRouteId: String,
  currentLoad: { type: Number, default: 0 }, // in percentage of capacity
  capacity: Number, // total capacity in tons or liters
  status: { 
    type: String, 
    enum: ['active', 'idle', 'maintenance', 'offline'], 
    default: 'idle' 
  },
  lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Truck', truckSchema);
