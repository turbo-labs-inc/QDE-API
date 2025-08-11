import { Request, Response } from 'express';
import { MilestoneService } from './milestone.service';

export class MilestoneController {
    static async getAll(req: Request, res: Response) {
        try {
            const projectId = req.query.project_id as string | undefined;
            const milestones = await MilestoneService.getAll(projectId);
            res.json(milestones);
        } catch (error) {
            console.error('Error in getAll controller:', error);
            res.status(500).json({ error: 'Failed to fetch milestones' });
        }
    }

    static async getById(req: Request, res: Response) {
        try {
            const milestone = await MilestoneService.getById(req.params.id);
            if (!milestone) {
                return res.status(404).json({ error: 'Milestone not found' });
            }
            res.json(milestone);
        } catch (error) {
            console.error('Error in getById controller:', error);
            res.status(500).json({ error: 'Failed to fetch milestone' });
        }
    }

    static async create(req: Request, res: Response) {
        try {
            const newMilestone = await MilestoneService.create(req.body);
            res.status(201).json(newMilestone);
        } catch (error) {
            console.error('Error in create controller:', error);
            res.status(500).json({ error: 'Failed to create milestone' });
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const updatedMilestone = await MilestoneService.update(req.params.id, req.body);
            if (!updatedMilestone) {
                return res.status(404).json({ error: 'Milestone not found' });
            }
            res.json(updatedMilestone);
        } catch (error) {
            console.error('Error in update controller:', error);
            res.status(500).json({ error: 'Failed to update milestone' });
        }
    }

    static async delete(req: Request, res: Response) {
        try {
            const result = await MilestoneService.delete(req.params.id);
            if (!result) {
                return res.status(404).json({ error: 'Milestone not found' });
            }
            res.status(204).send();
        } catch (error) {
            console.error('Error in delete controller:', error);
            res.status(500).json({ error: 'Failed to delete milestone' });
        }
    }
}
