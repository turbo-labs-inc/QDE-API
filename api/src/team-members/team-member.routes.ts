import { Router } from 'express';
import { TeamMemberController } from './team-member.controller';

const router = Router();

router.get('/', TeamMemberController.getAll);
router.get('/:id', TeamMemberController.getById);
router.post('/', TeamMemberController.create);
router.put('/:id', TeamMemberController.update);
router.delete('/:id', TeamMemberController.delete);

export const teamMemberRoutes = router;
