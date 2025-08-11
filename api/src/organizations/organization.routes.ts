import { Router } from 'express';
import { OrganizationController } from './organization.controller';

const router = Router();

router.get('/', OrganizationController.getAll);
router.get('/:id', OrganizationController.getById);
router.post('/', OrganizationController.create);
router.put('/:id', OrganizationController.update);
router.delete('/:id', OrganizationController.delete);
router.post('/:id/image', OrganizationController.uploadImage);

export const organizationRoutes = router;
