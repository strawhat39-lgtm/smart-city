const express = require('express');
const router = express.Router();
const Alert = require('../models/Alert');
const { protect } = require('../middleware/auth');

// @route   GET /api/alerts
// @desc    Get all alerts (unresolved first)
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const filter = {};
    if (req.query.active === 'true') {
      filter.resolved = false;
    }
    const alerts = await Alert.find(filter).sort({ resolved: 1, timestamp: -1 });
    res.json(alerts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   POST /api/alerts
// @desc    Create a system alert
// @access  Private
router.post('/', protect, async (req, res) => {
  const { type, severity, binId, message } = req.body;

  try {
    const newAlert = new Alert({
      type,
      severity,
      binId,
      message
    });

    const alert = await newAlert.save();
    res.status(201).json(alert);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @route   PUT /api/alerts/:id
// @desc    Resolve an alert
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    const alert = await Alert.findById(req.params.id);

    if (!alert) {
      return res.status(404).json({ message: 'Alert not found' });
    }

    alert.resolved = true;
    alert.resolvedAt = Date.now();

    await alert.save();
    res.json(alert);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
