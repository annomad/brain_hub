import { Router } from 'express';
import { ConfigController } from '../controllers/ConfigController';
import { authenticate } from '../middleware/auth';

const router = Router();
const controller = new ConfigController();

router.get('/', (req, res) => controller.list(req, res));
router.post('/', authenticate, (req, res) => controller.create(req, res));
router.get('/:id', (req, res) => controller.get(req, res));
router.put('/:id', authenticate, (req, res) => controller.update(req, res));
router.delete('/:id', authenticate, (req, res) => controller.delete(req, res));

export default router;