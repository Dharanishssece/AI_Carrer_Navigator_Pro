require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const careerRoutes = require('./routes/careerRoutes');
const assessmentRoutes = require('./routes/assessmentRoutes');
const mlRoutes = require('./routes/mlRoutes');

const app = express();
const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/career_navigator';

// Middleware
app.use(cors({ origin: '*' }));
app.use(express.json());

// Routes
app.use('/api/career', careerRoutes);
app.use('/api/assessment', assessmentRoutes);
app.use('/api/ml', mlRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

function startServer(port) {
  const server = app.listen(port)
    .on('listening', () => console.log(`\n🚀 Server running on http://localhost:${port}\n`))
    .on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.warn(`⚠️  Port ${port} in use, trying port ${port + 1}...`);
        startServer(port + 1);
      } else {
        console.error('❌ Server error:', err.message);
        process.exit(1);
      }
    });
  return server;
}

// Connect to MongoDB then start server
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    startServer(PORT);
  })
  .catch(err => {
    console.error('⚠️  MongoDB connection error:', err.message);
    console.log('   Starting server without database (demo mode)...');
    startServer(PORT);
  });

module.exports = app;

