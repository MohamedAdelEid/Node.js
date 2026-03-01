import mongoose from 'mongoose';

const URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/postsdb';

export const myconnection = mongoose
  .connect(URI)
  .then(() => console.log('DB connected'))
  .catch((err) => console.log(err));
