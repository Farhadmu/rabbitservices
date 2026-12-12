const app = require('./app');
const env = require('./config/env');
const connectDB = require('./config/db');
const { seedCatalogIfEmpty, seedAdminFromEnv } = require('./utils/seedData');

async function startServer() {
  try {
    await connectDB();
    console.log('MongoDB connected successfully.');

    await seedCatalogIfEmpty();

    if (process.env.SEED_ADMIN_EMAIL && process.env.SEED_ADMIN_PASSWORD) {
      await seedAdminFromEnv({
        name: process.env.SEED_ADMIN_NAME || 'Rabbit Service Admin',
        email: process.env.SEED_ADMIN_EMAIL,
        password: process.env.SEED_ADMIN_PASSWORD,
      });
    }

    app.listen(env.port, () => {
      console.log(`Rabbit Service API running on port ${env.port} (${env.nodeEnv})`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

startServer();
