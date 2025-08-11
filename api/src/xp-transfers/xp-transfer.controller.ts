import { Request, Response } from 'express';
import { XpTransferService } from './xp-transfer.service';

export class XpTransferController {
    static async getAll(req: Request, res: Response) {
        try {
            const xpTransfers = await XpTransferService.getAll();
            res.json(xpTransfers);
        } catch (error) {
            console.error('Error in getAll:', error);
            res.status(500).json({ error: 'Failed to fetch XP transfers' });
        }
    }

    static async getById(req: Request, res: Response) {
        try {
            const xpTransfer = await XpTransferService.getById(req.params.id);
            if (!xpTransfer) {
                return res.status(404).json({ error: 'XP transfer not found' });
            }
            res.json(xpTransfer);
        } catch (error) {
            console.error('Error in getById:', error);
            res.status(500).json({ error: 'Failed to fetch XP transfer' });
        }
    }

    static async create(req: Request, res: Response) {
        try {
            const newXpTransfer = await XpTransferService.create(req.body);
            res.status(201).json(newXpTransfer);
        } catch (error) {
            console.error('Error in create:', error);
            res.status(500).json({ error: 'Failed to create XP transfer' });
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const updatedXpTransfer = await XpTransferService.update(req.params.id, req.body);
            if (!updatedXpTransfer) {
                return res.status(404).json({ error: 'XP transfer not found' });
            }
            res.json(updatedXpTransfer);
        } catch (error) {
            console.error('Error in update:', error);
            res.status(500).json({ error: 'Failed to update XP transfer' });
        }
    }

    static async delete(req: Request, res: Response) {
        try {
            const result = await XpTransferService.delete(req.params.id);
            if (!result) {
                return res.status(404).json({ error: 'XP transfer not found' });
            }
            res.status(204).send();
        } catch (error) {
            console.error('Error in delete:', error);
            res.status(500).json({ error: 'Failed to delete XP transfer' });
        }
    }

    // Additional controller methods for the new service methods
    static async getByWorkItem(req: Request, res: Response) {
        try {
            const xpTransfers = await XpTransferService.getByWorkItem(req.params.workItemId);
            res.json(xpTransfers);
        } catch (error) {
            console.error('Error in getByWorkItem:', error);
            res.status(500).json({ error: 'Failed to fetch XP transfers for work item' });
        }
    }

    static async getByTeamMember(req: Request, res: Response) {
        try {
            const xpTransfers = await XpTransferService.getByTeamMember(req.params.teamMemberId);
            res.json(xpTransfers);
        } catch (error) {
            console.error('Error in getByTeamMember:', error);
            res.status(500).json({ error: 'Failed to fetch XP transfers for team member' });
        }
    }
}
