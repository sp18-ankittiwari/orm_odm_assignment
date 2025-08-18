const express = require('express');
const dotenv = require('dotenv');
// Load environment variables
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Basic route
app.get('/', (req, res) => {
  res.json({
    message: 'ORM & ODM Lecture Demo Server',
    endpoints: {
      postgres: '/api/postgres',
      mongodb: '/api/mongodb'
    }
  });
});
// Health check route
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});
// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});
// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📚 ORM & ODM Lecture Demo`);
  console.log(`🔗 PostgreSQL with Sequelize`);
  console.log(`🔗 MongoDB with Mongoose`);
});
module.exports = app; 


