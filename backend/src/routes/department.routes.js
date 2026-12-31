import { Router } from 'express';
import Department from '../models/Department.js';
import { protect, allowRoles } from '../middleware/auth.js';
const router = Router();
router.use(protect);
router.get('/', async (_req, res) => res.json({ departments: await Department.find().sort({ name: 1 }) }));
router.post('/', allowRoles('admin'), async (req, res) => {
  const { name, description, icon, color } = req.body;
  if (!name) return res.status(400).json({ message: 'Department name is required' });
  const department = await Department.create({ name, description, icon, color });
  res.status(201).json({ department });
});
export default router;
