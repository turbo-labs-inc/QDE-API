import { Router } from 'express';
import { WorkItemTypeCategoryController } from './work-item-type-category.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();
const categoryController = new WorkItemTypeCategoryController();

router.use(authMiddleware);

router.get('/', categoryController.getAll);
router.get('/:id', categoryController.getById);
router.get('/by-type/:typeId', categoryController.getByTypeId);
router.post('/', categoryController.create);
router.put('/:id', categoryController.update);
router.delete('/:id', categoryController.delete);

export const workItemTypeCategoryRoutes = router;