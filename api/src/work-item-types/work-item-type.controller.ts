import { Request, Response } from 'express';
import { WorkItemTypeService } from './work-item-type.service';

const workItemTypeService = new WorkItemTypeService();

export class WorkItemTypeController {
  async getAll(req: Request, res: Response) {
    try {
      const workItemTypes = await workItemTypeService.getAll();
      res.json(workItemTypes);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch work item types' });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const workItemType = await workItemTypeService.getById(parseInt(id));
      res.json(workItemType);
    } catch (error) {
      res.status(404).json({ error: 'Work item type not found' });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const workItemType = await workItemTypeService.create(req.body);
      res.status(201).json(workItemType);
    } catch (error) {
      res.status(400).json({ error: 'Failed to create work item type' });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const workItemType = await workItemTypeService.update(parseInt(id), req.body);
      res.json(workItemType);
    } catch (error) {
      res.status(400).json({ error: 'Failed to update work item type' });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await workItemTypeService.delete(parseInt(id));
      res.status(204).send();
    } catch (error) {
      res.status(400).json({ error: 'Failed to delete work item type' });
    }
  }
}