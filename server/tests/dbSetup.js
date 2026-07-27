import mongoose from 'mongoose';

export const connectTestDB = async () => {
  if (process.env.MONGODB_TEST_URI && mongoose.connection.readyState === 0) {
    try {
      await mongoose.connect(process.env.MONGODB_TEST_URI, { serverSelectionTimeoutMS: 1000 });
    } catch (err) {}
  }
};

export const clearTestDB = async () => {
  if (mongoose.connection.readyState === 1) {
    try {
      const collections = mongoose.connection.collections;
      for (const key in collections) {
        await collections[key].deleteMany({});
      }
    } catch (err) {}
  }
};

export const disconnectTestDB = async () => {
  if (mongoose.connection.readyState !== 0) {
    try {
      await mongoose.connection.close();
    } catch (err) {}
  }
};
