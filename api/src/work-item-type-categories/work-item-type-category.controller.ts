import { Request, Response } from 'express';
import { WorkItemTypeCategoryService } from './work-item-type-category.service';

const categoryService = new WorkItemTypeCategoryService();

export class WorkItemTypeCategoryController {
  async getAll(req: Request, res: Response) {
    try {
      const categories = await categoryService.getAll();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch work item type categories' });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const category = await categoryService.getById(parseInt(id));
      res.json(category);
    } catch (error) {
      res.status(404).json({ error: 'Work item type category not found' });
    }
  }

  async getByTypeId(req: Request, res: Response) {
    try {
      const { typeId } = req.params;
      const categories = await categoryService.getByTypeId(parseInt(typeId));
      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch categories for type' });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const category = await categoryService.create(req.body);
      res.status(201).json(category);
    } catch (error) {
      res.status(400).json({ error: 'Failed to create work item type category' });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const category = await categoryService.update(parseInt(id), req.body);
      res.json(category);
    } catch (error) {
      res.status(400).json({ error: 'Failed to update work item type category' });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await categoryService.delete(parseInt(id));
      res.status(204).send();
    } catch (error) {
      res.status(400).json({ error: 'Failed to delete work item type category' });
    }
  }
}