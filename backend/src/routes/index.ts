import { Router } from 'express';
import authRoutes from './auth';
import configRoutes from './configs';

const router = Router();

router.use('/auth', authRoutes);
router.use('/configs', configRoutes);

// Health check
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

export default router;