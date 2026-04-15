const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Bin = require('./models/Bin');
const Truck = require('./models/Truck');
const Alert = require('./models/Alert');

dotenv.config();

const CITY_CENTER = { lat: 1.3521, lng: 103.8198 };

const zones = [
  { id: 'zone-north', name: 'North District', lat: CITY_CENTER.lat + 0.04, lng: CITY_CENTER.lng },
  { id: 'zone-south', name: 'South District', lat: CITY_CENTER.lat - 0.03, lng: CITY_CENTER.lng + 0.02 },
  { id: 'zone-west', name: 'West District', lat: CITY_CENTER.lat, lng: CITY_CENTER.lng - 0.05 },
  { id: 'zone-east', name: 'East District', lat: CITY_CENTER.lat + 0.01, lng: CITY_CENTER.lng + 0.06 },
];

const seedBins = () => {
  return Array.from({ length: 30 }).map((_, i) => {
    const fillLevel = Math.floor(Math.random() * 100);
    let status = 'normal';
    if (fillLevel > 85) status = 'critical';
    else if (fillLevel > 60) status = 'warning';

    const zone = zones[i % zones.length];
    const lat = zone.lat + (Math.random() - 0.5) * 0.04;
    const lng = zone.lng + (Math.random() - 0.5) * 0.04;

    return {
      binId: `bin-${i + 1}`,
      location: { lat, lng },
      locationName: `${zone.name} - Sector ${String.fromCharCode(65 + (i % 26))}`,
      capacity: 500,
      fillLevel,
      status,
    };
  });
};

const seedTrucks = [
  { truckId: 'truck-1', driverName: 'Ravi Kumar', currentLocation: { lat: CITY_CENTER.lat + 0.01, lng: CITY_CENTER.lng + 0.01 }, currentLoad: 45, capacity: 100, status: 'active' },
  { truckId: 'truck-2', driverName: 'Priya Singh', currentLocation: { lat: CITY_CENTER.lat - 0.02, lng: CITY_CENTER.lng - 0.01 }, currentLoad: 12, capacity: 100, status: 'idle' },
  { truckId: 'truck-3', driverName: 'Amit Patel', currentLocation: { lat: CITY_CENTER.lat + 0.03, lng: CITY_CENTER.lng - 0.02 }, currentLoad: 88, capacity: 100, status: 'maintenance' },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected for seeding...');

    // Clear existing data
    await Bin.deleteMany({});
    await Truck.deleteMany({});
    await Alert.deleteMany({});
    console.log('Cleared existing data.');

    // Insert bins
    const bins = seedBins();
    await Bin.insertMany(bins);
    console.log(`Inserted ${bins.length} bins.`);

    // Insert trucks
    await Truck.insertMany(seedTrucks);
    console.log(`Inserted ${seedTrucks.length} trucks.`);

    // Generate alerts for critical bins
    const criticalBins = bins.filter(b => b.status === 'critical');
    const alerts = criticalBins.map((bin, i) => ({
      type: 'overflow_warning',
      severity: 'high',
      binId: bin.binId,
      message: `Bin ${bin.binId} at ${bin.locationName} is nearing overflow (${bin.fillLevel}%).`,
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
