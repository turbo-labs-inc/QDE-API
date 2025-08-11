import { Request, Response } from 'express';
import { WorkItemService } from './work-item.service';

export class WorkItemController {
    static async getAll(req: Request, res: Response) {
        try {
            const { project_id, feature_id, assigned_to } = req.query;
            
            let workItems;
            if (project_id) {
                workItems = await WorkItemService.getByProjectId(project_id as string);
            } else if (feature_id) {
                workItems = await WorkItemService.getByFeatureId(feature_id as string);
            } else if (assigned_to) {
                workItems = await WorkItemService.getByAssignee(assigned_to as string);
            } else {
                workItems = await WorkItemService.getAll();
            }
            
            res.json(workItems);
        } catch (error) {
            console.error('Error in getAll controller:', error);
            res.status(500).json({ 
                error: 'Failed to fetch work items',
                message: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }

    static async getById(req: Request, res: Response) {
        try {
            const workItem = await WorkItemService.getById(req.params.id);
            
            if (!workItem) {
                return res.status(404).json({ error: 'Work item not found' });
            }
            
            res.json(workItem);
        } catch (error) {
            console.error('Error in getById controller:', error);
            res.status(500).json({ 
                error: 'Failed to fetch work item',
                message: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }

    static async create(req: Request, res: Response) {
        try {
            // Validate required fields
            if (!req.body.project_id || !req.body.summary) {
                return res.status(400).json({ 
                    error: 'Missing required fields',
                    requiredFields: ['project_id', 'summary']
                });
            }
            
            const newWorkItem = await WorkItemService.create(req.body);
            res.status(201).json(newWorkItem);
        } catch (error) {
            console.error('Error in create controller:', error);
            res.status(500).json({ 
                error: 'Failed to create work item',
                message: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const updatedWorkItem = await WorkItemService.update(req.params.id, req.body);
            
            if (!updatedWorkItem) {
                return res.status(404).json({ error: 'Work item not found' });
            }
            
            res.json(updatedWorkItem);
        } catch (error) {
            console.error('Error in update controller:', error);
            res.status(500).json({ 
                error: 'Failed to update work item',
                message: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }

    static async updateStatus(req: Request, res: Response) {
        try {
            const { status } = req.body;
            
            if (!status) {
                return res.status(400).json({ error: 'Status is required' });
            }
            
            const updatedWorkItem = await WorkItemService.updateStatus(req.params.id, status);
            
            if (!updatedWorkItem) {
                return res.status(404).json({ error: 'Work item not found' });
            }
            
            res.json(updatedWorkItem);
        } catch (error) {
            console.error('Error in updateStatus controller:', error);
            res.status(500).json({ 
                error: 'Failed to update work item status',
                message: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }

    static async delete(req: Request, res: Response) {
        try {
            const result = await WorkItemService.delete(req.params.id);
            res.status(200).json(result);
        } catch (error) {
            console.error('Error in delete controller:', error);
            res.status(500).json({ 
                error: 'Failed to delete work item',
                message: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }
}