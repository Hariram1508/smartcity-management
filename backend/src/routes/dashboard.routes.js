import { Router } from 'express';
import Complaint from '../models/Complaint.js';
import User from '../models/User.js';
import Department from '../models/Department.js';
import { protect } from '../middleware/auth.js';
const router = Router();
router.get('/stats', protect, async (req, res) => {
  const scope = req.user.role === 'citizen' ? { citizen: req.user._id } : req.user.role === 'officer' ? { assignedTo: req.user._id } : {};
  const [total, submitted, progress, resolved, citizens, departments, recent] = await Promise.all([
    Complaint.countDocuments(scope),
    Complaint.countDocuments({ ...scope, status: 'submitted' }),
    Complaint.countDocuments({ ...scope, status: 'in-progress' }),
    Complaint.countDocuments({ ...scope, status: 'resolved' }),
    req.user.role === 'admin' ? User.countDocuments({ role: 'citizen' }) : Promise.resolve(0),
    Department.countDocuments(),
    Complaint.find(scope).sort({ createdAt: -1 }).limit(5).select('title category status priority location createdAt')
  ]);
  res.json({ stats: { total, submitted, inProgress: progress, resolved, citizens, departments }, recent });
});
export default router;
