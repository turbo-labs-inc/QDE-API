import { Request, Response } from 'express';
import { ProjectService } from './project.service';

export class ProjectController {
    static async getAll(req: Request, res: Response) {
        try {
            const projects = await ProjectService.getAll();
            res.json(projects);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch projects' });
        }
    }

    static async getById(req: Request, res: Response) {
        try {
            const project = await ProjectService.getById(req.params.id);
            res.json(project);
        } catch (error) {
            res.status(404).json({ error: 'Project not found' });
        }
    }

    static async create(req: Request, res: Response) {
        try {
            const newProject = await ProjectService.create(req.body);
            res.status(201).json(newProject);
        } catch (error) {
            res.status(400).json({ error: 'Failed to create project' });
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const updatedProject = await ProjectService.update(req.params.id, req.body);
            res.json(updatedProject);
        } catch (error) {
            res.status(400).json({ error: 'Failed to update project' });
        }
    }

    static async delete(req: Request, res: Response) {
        try {
            await ProjectService.delete(req.params.id);
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ error: 'Failed to delete project' });
        }
    }
}