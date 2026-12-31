import mongoose from 'mongoose';
const departmentSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  description: { type: String, default: '' },
  icon: { type: String, default: 'building-2' },
  color: { type: String, default: '#2563eb' }
}, { timestamps: true });
export default mongoose.model('Department', departmentSchema);
