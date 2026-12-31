import { Router } from 'express';
import Complaint from '../models/Complaint.js';
import { protect, allowRoles } from '../middleware/auth.js';
const router = Router();
router.use(protect);
router.get('/', async (req, res) => {
  const { status, search, category } = req.query;
  const filter = {};
  if (req.user.role === 'citizen') filter.citizen = req.user._id;
  if (req.user.role === 'officer') filter.$or = [{ assignedTo: req.user._id }, { assignedTo: null }];
  if (status) filter.status = status;
  if (category) filter.category = category;
  if (search) filter.$and = [...(filter.$and || []), { $or: [
    { title: { $regex: search, $options: 'i' } }, { location: { $regex: search, $options: 'i' } }
  ] }];
  const items = await Complaint.find(filter).populate('citizen', 'name email').populate('assignedTo', 'name').populate('department', 'name').sort({ createdAt: -1 });
  res.json({ complaints: items });
});
router.post('/', allowRoles('citizen', 'admin'), async (req, res) => {
  const { title, description, category, location, priority } = req.body;
  if (!title || !description || !category || !location) return res.status(400).json({ message: 'Please fill all required fields' });
  const complaint = await Complaint.create({ title, description, category, location, priority, citizen: req.user._id });
  res.status(201).json({ complaint });
});
router.get('/:id', async (req, res) => {
  const item = await Complaint.findById(req.params.id).populate('citizen', 'name email').populate('assignedTo', 'name').populate('department', 'name');
  if (!item) return res.status(404).json({ message: 'Complaint not found' });
  if (req.user.role === 'citizen' && String(item.citizen._id) !== String(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
  res.json({ complaint: item });
});
router.patch('/:id/status', allowRoles('admin', 'officer'), async (req, res) => {
  const allowed = ['submitted', 'in-progress', 'resolved', 'rejected'];
  if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid status' });
  const item = await Complaint.findByIdAndUpdate(req.params.id, { status: req.body.status, resolutionNote: req.body.resolutionNote || '' }, { new: true, runValidators: true });
  if (!item) return res.status(404).json({ message: 'Complaint not found' });
  res.json({ complaint: item });
});
router.patch('/:id/assign', allowRoles('admin'), async (req, res) => {
  const item = await Complaint.findByIdAndUpdate(req.params.id, { assignedTo: req.body.officerId || null, department: req.body.departmentId || null }, { new: true });
  if (!item) return res.status(404).json({ message: 'Complaint not found' });
  res.json({ complaint: item });
});
router.delete('/:id', allowRoles('admin'), async (req, res) => {
  const item = await Complaint.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Complaint not found' });
  res.json({ message: 'Complaint deleted' });
});
export default router;
