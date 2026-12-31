import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Department from './models/Department.js';
import Complaint from './models/Complaint.js';
await mongoose.connect(process.env.MONGO_URI);
await Promise.all([User.deleteMany({}), Department.deleteMany({}), Complaint.deleteMany({})]);
const departments = await Department.insertMany([
  { name: 'Sanitation', description: 'Waste collection and cleanliness', icon: 'recycle', color: '#16a34a' },
  { name: 'Roads & Transport', description: 'Road maintenance and traffic', icon: 'route', color: '#2563eb' },
  { name: 'Water Supply', description: 'Water and drainage services', icon: 'droplets', color: '#0891b2' },
  { name: 'Electricity', description: 'Street lights and power issues', icon: 'zap', color: '#d97706' }
]);
const hash = (p) => bcrypt.hash(p, 12);
const [admin, officer, citizen] = await User.insertMany([
  { name: 'City Administrator', email: 'admin@smartcity.local', password: await hash('Admin@12345'), role: 'admin' },
  { name: 'Arun Kumar', email: 'officer@smartcity.local', password: await hash('Officer@12345'), role: 'officer', department: departments[0]._id },
  { name: 'Priya Sharma', email: 'citizen@smartcity.local', password: await hash('Citizen@12345'), role: 'citizen' }
]);
await Complaint.insertMany([
  { title: 'Overflowing garbage bin', description: 'Waste has not been collected for several days.', category: 'Sanitation', location: 'Anna Nagar, Chennai', priority: 'high', status: 'in-progress', citizen: citizen._id, assignedTo: officer._id, department: departments[0]._id },
  { title: 'Street light not working', description: 'Street light is not working near the bus stop.', category: 'Electricity', location: 'T. Nagar, Chennai', priority: 'medium', status: 'submitted', citizen: citizen._id },
  { title: 'Road pothole', description: 'Large pothole causing traffic issues.', category: 'Roads & Transport', location: 'Velachery, Chennai', priority: 'urgent', status: 'resolved', citizen: citizen._id, assignedTo: officer._id }
]);
console.log('Seed complete. Demo users created.');
await mongoose.disconnect();
