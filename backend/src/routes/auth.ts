import { Router } from 'express';

const router = Router();

// Placeholder routes - will be implemented later
router.post('/login', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

router.post('/logout', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

export default router; 