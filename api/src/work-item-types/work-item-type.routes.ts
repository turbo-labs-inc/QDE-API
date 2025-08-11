import { Router } from 'express';
import { WorkItemTypeController } from './work-item-type.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();
const workItemTypeController = new WorkItemTypeController();

router.use(authMiddleware);

router.get('/', workItemTypeController.getAll);
router.get('/:id', workItemTypeController.getById);
router.post('/', workItemTypeController.create);
router.put('/:id', workItemTypeController.update);
router.delete('/:id', workItemTypeController.delete);

export const workItemTypeRoutes = router;