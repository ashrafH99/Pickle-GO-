import { Router } from 'express';
const router = Router();
router.get('/:locationId', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});
export default router; 