const mongoose = require('mongoose');
const env = require('./env');

let memoryServer = null;

async function connectDB(uriOverride) {
  let uri = uriOverride || env.mongodbUri;

  if (!uri) {
    if (env.nodeEnv === 'production') {
      throw new Error('MONGODB_URI is not configured. Please set MONGODB_URI in your .env file.');
    }
    // Local development fallback when MONGODB_URI is not yet configured
    const { MongoMemoryServer } = require('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    uri = memoryServer.getUri();
    console.warn('[Dev DB] MONGODB_URI not set — running with local mongodb-memory-server instance.');
  }

  mongoose.set('strictQuery', true);
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 10000,
  });

  return mongoose.connection;
}

module.exports = connectDB;
