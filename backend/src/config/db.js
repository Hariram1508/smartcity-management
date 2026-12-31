import mongoose from 'mongoose';
const uri = process.env.MONGO_URI;
if (!uri) {
  console.error('MONGO_URI is missing. Add it to backend/.env');
  process.exit(1);
}
mongoose.connect(uri)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => { console.error('MongoDB connection failed:', err.message); process.exit(1); });
