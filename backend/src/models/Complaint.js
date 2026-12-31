import mongoose from 'mongoose';
const complaintSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, maxlength: 2000 },
  category: { type: String, required: true },
  location: { type: String, required: true, trim: true },
  priority: { type: String, enum: ['low', 'medium', 'high', 'urgent'], default: 'medium' },
  status: { type: String, enum: ['submitted', 'in-progress', 'resolved', 'rejected'], default: 'submitted' },
  citizen: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', default: null },
  resolutionNote: { type: String, default: '' }
}, { timestamps: true });
export default mongoose.model('Complaint', complaintSchema);
