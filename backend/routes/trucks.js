const express = require('express');
const router = express.Router();
const Truck = require('../models/Truck');
const { protect } = require('../middleware/auth');

// @route   GET /api/trucks
// @desc    Get all trucks
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const trucks = await Truck.find();
    res.json(trucks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   POST /api/trucks
// @desc    Update truck telemetry
// @access  Private
router.post('/', protect, async (req, res) => {
  const { truckId, driverName, currentLocation, activeRouteId, currentLoad, capacity, status } = req.body;

  try {
    let truck = await Truck.findOne({ truckId });

    if (truck) {
      truck = await Truck.findOneAndUpdate(
        { truckId },
        { $set: { driverName, currentLocation, activeRouteId, currentLoad, capacity, status, lastUpdated: Date.now() } },
        { new: true }
      );
      return res.json(truck);
    }

    truck = new Truck({
      truckId,
      driverName,
      currentLocation,
      activeRouteId,
      currentLoad,
      capacity,
      status
    });

    await truck.save();
    res.status(201).json(truck);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
