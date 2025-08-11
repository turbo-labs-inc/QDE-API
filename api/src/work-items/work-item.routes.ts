import { Router } from 'express';
import { WorkItemController } from './work-item.controller';

const router = Router();

router.get('/', WorkItemController.getAll);
router.get('/:id', WorkItemController.getById);
router.post('/', WorkItemController.create);
router.put('/:id', WorkItemController.update);
router.patch('/:id/status', WorkItemController.updateStatus);
router.delete('/:id', WorkItemController.delete);

export const workItemRoutes = router;