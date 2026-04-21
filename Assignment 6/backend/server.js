const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const MONGODB_URI = 'mongodb://127.0.0.1:27017/used_vehicles';
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB locally'))
.catch(err => console.error('Failed to connect to MongoDB', err));

// Routes
const vehiclesRouter = require('./routes/vehicles');
app.use('/api/vehicles', vehiclesRouter);

// Basic route for testing
app.get('/', (req, res) => {
  res.send('Used Vehicles API is running...');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
