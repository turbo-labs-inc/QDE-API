import { Router } from 'express';
import { FeatureController } from './feature.controller';

const router = Router();

router.get('/with-work-items', FeatureController.getAllWithWorkItems);
router.get('/', FeatureController.getAll);
router.get('/:id', FeatureController.getById);
router.post('/', FeatureController.create);
router.put('/:id', FeatureController.update);
router.delete('/:id', FeatureController.delete);

export const featureRoutes = router;
