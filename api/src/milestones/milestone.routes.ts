import { Router } from 'express';
import { MilestoneController } from './milestone.controller';

const router = Router();

router.get('/', MilestoneController.getAll);
router.get('/:id', MilestoneController.getById);
router.post('/', MilestoneController.create);
router.put('/:id', MilestoneController.update);
router.delete('/:id', MilestoneController.delete);

export const milestoneRoutes = router;
