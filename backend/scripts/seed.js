const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Bin = require('../models/Bin');
const Truck = require('../models/Truck');
const Alert = require('../models/Alert');

dotenv.config({ path: './.env' });

const CITY_CENTER = { lat: 1.3521, lng: 103.8198 };

const mockZones = [
  { id: 'zone-north', name: 'North District', center: [CITY_CENTER.lat + 0.04, CITY_CENTER.lng], radius: 3000 },
  { id: 'zone-south', name: 'South District', center: [CITY_CENTER.lat - 0.03, CITY_CENTER.lng + 0.02], radius: 2500 },
  { id: 'zone-west', name: 'West District', center: [CITY_CENTER.lat, CITY_CENTER.lng - 0.05], radius: 3500 },
  { id: 'zone-east', name: 'East District', center: [CITY_CENTER.lat + 0.01, CITY_CENTER.lng + 0.06], radius: 2800 },
];

const generateMockBins = (count) => {
  return Array.from({ length: count }).map((_, i) => {
    const fillLevel = Math.floor(Math.random() * 100);
    let status = 'normal';
    if (fillLevel > 85) status = 'critical';
    else if (fillLevel > 60) status = 'warning';

    const zone = mockZones[i % mockZones.length];
    const lat = zone.center[0] + (Math.random() - 0.5) * 0.04;
    const lng = zone.center[1] + (Math.random() - 0.5) * 0.04;

    return {
      binId: `bin-${i + 1}`,
      location: { lat, lng },
      locationName: `${zone.name} - Sector ${String.fromCharCode(65 + (i % 26))}`,
      capacity: 500,
      fillLevel,
      status,
      lastUpdated: new Date()
    };
  });
};

const initialTrucks = [
  { truckId: 'truck-1', driverName: 'Alpha Unit', capacity: 100, currentLoad: 45, status: 'active', currentLocation: { lat: CITY_CENTER.lat + 0.01, lng: CITY_CENTER.lng + 0.01 } },
  { truckId: 'truck-2', driverName: 'Beta Unit', capacity: 100, currentLoad: 12, status: 'idle', currentLocation: { lat: CITY_CENTER.lat - 0.02, lng: CITY_CENTER.lng - 0.01 } },
  { truckId: 'truck-3', driverName: 'Gamma Unit', capacity: 100, currentLoad: 88, status: 'maintenance', currentLocation: { lat: CITY_CENTER.lat + 0.03, lng: CITY_CENTER.lng - 0.02 } },
];

async function seed() {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error('MONGODB_URI is not defined in .env');

    await mongoose.connect(uri);
    console.log('MongoDB Connected for seeding...');

    // Clear existing data
    await Bin.deleteMany({});
    await Truck.deleteMany({});
    await Alert.deleteMany({});
    console.log('Cleared existing data.');

    // Insert bins
    const bins = generateMockBins(30);
    await Bin.insertMany(bins);
    console.log(`Inserted ${bins.length} bins.`);

    // Insert trucks
    await Truck.insertMany(initialTrucks);
    console.log(`Inserted ${initialTrucks.length} trucks.`);

    // Generate alerts for critical bins
    const criticalBins = bins.filter(b => b.status === 'critical');
    const alerts = criticalBins.map((bin, i) => ({
      type: 'overflow_warning',
      severity: 'high',
      binId: bin.binId,
      message: `Bin ${bin.binId} at ${bin.locationName} is nearing overflow (${bin.fillLevel}%).`,
      timestamp: new Date(),
    }));
    await Alert.insertMany(alerts);
    console.log(`Inserted ${alerts.length} alerts.`);

    console.log('\n--- Seed Complete ---');
    process.exit(0);
  } catch (err) {
    console.error('Seed Error:', err.message);
    process.exit(1);
  }
}

seed();
