const sequelize = require('./database');
const User = require('../models/User');
const Problem = require('../models/Problem');

async function initializeDatabase() {
  try {
    // Test database connection
    await sequelize.authenticate();
    console.log('Database connection established successfully.');

    // Sync all models
    await sequelize.sync({ alter: true });
    console.log('Database synchronized successfully.');

    // Close connection
    await sequelize.close();
    console.log('Database initialization completed.');
  } catch (error) {
    console.error('Unable to initialize database:', error);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  initializeDatabase();
}

module.exports = initializeDatabase;
