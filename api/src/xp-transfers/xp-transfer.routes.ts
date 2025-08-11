import { Router } from 'express';
import { XpTransferController } from './xp-transfer.controller';

const router = Router();

router.get('/', XpTransferController.getAll);
router.get('/work-item/:workItemId', XpTransferController.getByWorkItem);
router.get('/team-member/:teamMemberId', XpTransferController.getByTeamMember);
router.get('/:id', XpTransferController.getById);
router.post('/', XpTransferController.create);
router.put('/:id', XpTransferController.update);
router.delete('/:id', XpTransferController.delete);

export const xpTransferRoutes = router;
