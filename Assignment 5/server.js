const express = require('express');
const Datastore = require('nedb-promises');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize NeDB (NoSQL Data Store)
const Destination = Datastore.create({ filename: path.join(__dirname, 'data/destinations.db'), autoload: true });
const Booking = Datastore.create({ filename: path.join(__dirname, 'data/bookings.db'), autoload: true });

console.log('Connected to local NeDB database');

// Middleware
app.use(cors()); // Allow static HTML files to fetch from the server
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Seed Data
async function seedDB() {
  const count = await Destination.count({});
  if (count === 0) {
    await Destination.insert([
      { _id: '1', name: 'Paris, France', description: 'Experience the city of love, the Eiffel Tower, and world-class cuisine.', price: 1200, imageUrl: 'https://images.unsplash.com/photo-1502602881226-261569fe525b?auto=format&fit=crop&q=80&w=800' },
      { _id: '2', name: 'Kyoto, Japan', description: 'Discover ancient temples, beautiful gardens, and traditional tea houses.', price: 1500, imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800' },
      { _id: '3', name: 'Santorini, Greece', description: 'Relax by the beautiful blue waters and stunning white architecture.', price: 1800, imageUrl: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=800' }
    ]);
  }
}
seedDB();

// --- REST API ENDPOINTS ---

// Get all destinations
app.get('/api/destinations', async (req, res) => {
  const destinations = await Destination.find({});
  res.json(destinations);
});

// Get single destination by ID
app.get('/api/destinations/:id', async (req, res) => {
  const destination = await Destination.findOne({ _id: req.params.id });
  if (!destination) return res.status(404).json({ error: 'Destination not found' });
  res.json(destination);
});

// Create a new booking
app.post('/api/bookings', async (req, res) => {
  const { userName, email, destinationName, date } = req.body;
  if (!userName || !email || !destinationName || !date) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  await Booking.insert({
    userName,
    email,
    destination: destinationName,
    date,
    createdAt: new Date()
  });

  res.json({ success: true, message: 'Booking successful', destinationName });
});

app.listen(PORT, () => {
  console.log(`API Server is running on http://localhost:${PORT}`);
});
