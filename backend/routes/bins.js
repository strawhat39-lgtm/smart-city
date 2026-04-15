const express = require('express');
const router = express.Router();
const Bin = require('../models/Bin');
const { protect } = require('../middleware/auth');

// @route   GET /api/bins
// @desc    Get all bins
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const bins = await Bin.find();
    res.json(bins);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   POST /api/bins
// @desc    Register a new bin or update existing
// @access  Private
router.post('/', protect, async (req, res) => {
  const { binId, location, capacity, fillLevel, status, locationName } = req.body;

  try {
    let bin = await Bin.findOne({ binId });

    if (bin) {
      // Update
      bin = await Bin.findOneAndUpdate(
        { binId },
        { $set: { location, capacity, fillLevel, status, locationName, lastUpdated: Date.now() } },
        { new: true }
      );
      return res.json(bin);
    }

    // Create
    bin = new Bin({
      binId,
      location,
      capacity,
      fillLevel,
      status,
      locationName
    });

    await bin.save();
    res.status(201).json(bin);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
