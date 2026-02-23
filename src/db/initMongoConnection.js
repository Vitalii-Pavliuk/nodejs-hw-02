import mongoose from 'mongoose';

export const initMongoConnection = async () => {
  const user =
    process.env.MONGODB_USER ?? process.env.MONGO_DB_USER;
  const password =
    process.env.MONGODB_PASSWORD ?? process.env.MONGO_DB_PASSWORD;
  const url = process.env.MONGODB_URL ?? process.env.MONGO_DB_HOST;
  const db = process.env.MONGODB_DB ?? process.env.MONGO_DB_DATABASE;

  if (!user || !password || !url || !db) {
    throw new Error(
      'Env vars for MongoDB are required: MONGODB_USER, MONGODB_PASSWORD, MONGODB_URL, MONGODB_DB (or MONGO_DB_* equivalents)',
    );
  }

  const uri = `mongodb+srv://${user}:${password}@${url}/${db}?retryWrites=true&w=majority&appName=Cluster0`;

  try {
    await mongoose.connect(uri);
    await mongoose.connection.db.admin().command({ ping: 1 });
    console.log('Mongo connection successfully established!');
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};
