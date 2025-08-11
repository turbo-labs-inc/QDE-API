import { Request, Response } from 'express';
import { FeatureService } from './feature.service';

export class FeatureController {
    static async getAll(req: Request, res: Response) {
        const features = await FeatureService.getAll();
        res.json(features);
    }

    static async getAllWithWorkItems(req: Request, res: Response) {
        const projectId = req.query.project_id as string | undefined;
        const milestoneId = req.query.milestone_id as string | undefined;
        console.log('API getAllWithWorkItems called with:', { projectId, milestoneId });
        const features = await FeatureService.getAllWithWorkItems(projectId, milestoneId);
        console.log('API returning', features.length, 'features');
        res.json(features);
    }

    static async getById(req: Request, res: Response) {
        const feature = await FeatureService.getById(req.params.id);
        res.json(feature);
    }

    static async create(req: Request, res: Response) {
        const newFeature = await FeatureService.create(req.body);
        res.status(201).json(newFeature);
    }

    static async update(req: Request, res: Response) {
        const updatedFeature = await FeatureService.update(req.params.id, req.body);
        res.json(updatedFeature);
    }

    static async delete(req: Request, res: Response) {
        await FeatureService.delete(req.params.id);
        res.status(204).send();
    }
}
