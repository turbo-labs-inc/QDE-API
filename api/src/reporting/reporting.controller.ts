import { Request, Response } from 'express';
import { ReportingService } from './reporting.service';

/**
 * Consolidated Reporting Controller
 * Handles all HTTP requests for reporting-related tables
 */
export class ReportingController {
    
    // ========================================
    // ARTIFACTS CONTROLLERS
    // ========================================
    
    static async getAllArtifacts(req: Request, res: Response) {
        try {
            const { organizationId, projectId } = req.query;
            const artifacts = await ReportingService.getArtifacts(
                organizationId as string | undefined,
                projectId as string | undefined
            );
            res.json(artifacts);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch artifacts' });
        }
    }

    static async getArtifactById(req: Request, res: Response) {
        try {
            const artifact = await ReportingService.getArtifactById(req.params.id);
            res.json(artifact);
        } catch (error) {
            res.status(404).json({ error: 'Artifact not found' });
        }
    }

    static async createArtifact(req: Request, res: Response) {
        try {
            const artifact = await ReportingService.createArtifact(req.body);
            res.status(201).json(artifact);
        } catch (error) {
            res.status(400).json({ error: 'Failed to create artifact' });
        }
    }

    static async updateArtifact(req: Request, res: Response) {
        try {
            const artifact = await ReportingService.updateArtifact(req.params.id, req.body);
            res.json(artifact);
        } catch (error) {
            res.status(400).json({ error: 'Failed to update artifact' });
        }
    }

    static async deleteArtifact(req: Request, res: Response) {
        try {
            await ReportingService.deleteArtifact(req.params.id);
            res.json({ message: 'Artifact deleted successfully' });
        } catch (error) {
            res.status(500).json({ error: 'Failed to delete artifact' });
        }
    }

    // ========================================
    // COMPONENTS CONTROLLERS
    // ========================================
    
    static async getAllComponents(req: Request, res: Response) {
        try {
            const { organizationId, projectId } = req.query;
            const components = await ReportingService.getComponents(
                organizationId as string | undefined,
                projectId as string | undefined
            );
            res.json(components);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch components' });
        }
    }

    static async getComponentById(req: Request, res: Response) {
        try {
            const component = await ReportingService.getComponentById(req.params.id);
            res.json(component);
        } catch (error) {
            res.status(404).json({ error: 'Component not found' });
        }
    }

    static async createComponent(req: Request, res: Response) {
        try {
            const component = await ReportingService.createComponent(req.body);
            res.status(201).json(component);
        } catch (error) {
            res.status(400).json({ error: 'Failed to create component' });
        }
    }

    static async updateComponent(req: Request, res: Response) {
        try {
            const component = await ReportingService.updateComponent(req.params.id, req.body);
            res.json(component);
        } catch (error) {
            res.status(400).json({ error: 'Failed to update component' });
        }
    }

    static async deleteComponent(req: Request, res: Response) {
        try {
            await ReportingService.deleteComponent(req.params.id);
            res.json({ message: 'Component deleted successfully' });
        } catch (error) {
            res.status(500).json({ error: 'Failed to delete component' });
        }
    }

    // ========================================
    // MODULES CONTROLLERS
    // ========================================
    
    static async getAllModules(req: Request, res: Response) {
        try {
            const { organizationId, projectId } = req.query;
            const modules = await ReportingService.getModules(
                organizationId as string | undefined,
                projectId as string | undefined
            );
            res.json(modules);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch modules' });
        }
    }

    static async getModuleById(req: Request, res: Response) {
        try {
            const module = await ReportingService.getModuleById(req.params.id);
            res.json(module);
        } catch (error) {
            res.status(404).json({ error: 'Module not found' });
        }
    }

    static async createModule(req: Request, res: Response) {
        try {
            const module = await ReportingService.createModule(req.body);
            res.status(201).json(module);
        } catch (error) {
            res.status(400).json({ error: 'Failed to create module' });
        }
    }

    static async updateModule(req: Request, res: Response) {
        try {
            const module = await ReportingService.updateModule(req.params.id, req.body);
            res.json(module);
        } catch (error) {
            res.status(400).json({ error: 'Failed to update module' });
        }
    }

    static async deleteModule(req: Request, res: Response) {
        try {
            await ReportingService.deleteModule(req.params.id);
            res.json({ message: 'Module deleted successfully' });
        } catch (error) {
            res.status(500).json({ error: 'Failed to delete module' });
        }
    }

    // ========================================
    // OBJECTS CONTROLLERS
    // ========================================
    
    static async getAllObjects(req: Request, res: Response) {
        try {
            const { organizationId, projectId } = req.query;
            const objects = await ReportingService.getObjects(
                organizationId as string | undefined,
                projectId as string | undefined
            );
            res.json(objects);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch objects' });
        }
    }

    static async getObjectById(req: Request, res: Response) {
        try {
            const object = await ReportingService.getObjectById(req.params.id);
            res.json(object);
        } catch (error) {
            res.status(404).json({ error: 'Object not found' });
        }
    }

    static async createObject(req: Request, res: Response) {
        try {
            const object = await ReportingService.createObject(req.body);
            res.status(201).json(object);
        } catch (error) {
            res.status(400).json({ error: 'Failed to create object' });
        }
    }

    static async updateObject(req: Request, res: Response) {
        try {
            const object = await ReportingService.updateObject(req.params.id, req.body);
            res.json(object);
        } catch (error) {
            res.status(400).json({ error: 'Failed to update object' });
        }
    }

    static async deleteObject(req: Request, res: Response) {
        try {
            await ReportingService.deleteObject(req.params.id);
            res.json({ message: 'Object deleted successfully' });
        } catch (error) {
            res.status(500).json({ error: 'Failed to delete object' });
        }
    }

    // ========================================
    // ACTIVITY LOGS CONTROLLERS
    // ========================================
    
    static async getAllActivityLogs(req: Request, res: Response) {
        try {
            const { organizationId, projectId } = req.query;
            const activityLogs = await ReportingService.getActivityLogs(
                organizationId as string | undefined,
                projectId as string | undefined
            );
            res.json(activityLogs);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch activity logs' });
        }
    }

    static async getActivityLogById(req: Request, res: Response) {
        try {
            const activityLog = await ReportingService.getActivityLogById(req.params.id);
            res.json(activityLog);
        } catch (error) {
            res.status(404).json({ error: 'Activity log not found' });
        }
    }

    static async createActivityLog(req: Request, res: Response) {
        try {
            const activityLog = await ReportingService.createActivityLog(req.body);
            res.status(201).json(activityLog);
        } catch (error) {
            res.status(400).json({ error: 'Failed to create activity log' });
        }
    }

    static async updateActivityLog(req: Request, res: Response) {
        try {
            const activityLog = await ReportingService.updateActivityLog(req.params.id, req.body);
            res.json(activityLog);
        } catch (error) {
            res.status(400).json({ error: 'Failed to update activity log' });
        }
    }

    static async deleteActivityLog(req: Request, res: Response) {
        try {
            await ReportingService.deleteActivityLog(req.params.id);
            res.json({ message: 'Activity log deleted successfully' });
        } catch (error) {
            res.status(500).json({ error: 'Failed to delete activity log' });
        }
    }

    // ========================================
    // OPEN QUESTIONS CONTROLLERS
    // ========================================
    
    static async getAllOpenQuestions(req: Request, res: Response) {
        try {
            const { organizationId, projectId } = req.query;
            const openQuestions = await ReportingService.getOpenQuestions(
                organizationId as string | undefined,
                projectId as string | undefined
            );
            res.json(openQuestions);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch open questions' });
        }
    }

    static async getOpenQuestionById(req: Request, res: Response) {
        try {
            const openQuestion = await ReportingService.getOpenQuestionById(req.params.id);
            res.json(openQuestion);
        } catch (error) {
            res.status(404).json({ error: 'Open question not found' });
        }
    }

    static async createOpenQuestion(req: Request, res: Response) {
        try {
            const openQuestion = await ReportingService.createOpenQuestion(req.body);
            res.status(201).json(openQuestion);
        } catch (error) {
            res.status(400).json({ error: 'Failed to create open question' });
        }
    }

    static async updateOpenQuestion(req: Request, res: Response) {
        try {
            const openQuestion = await ReportingService.updateOpenQuestion(req.params.id, req.body);
            res.json(openQuestion);
        } catch (error) {
            res.status(400).json({ error: 'Failed to update open question' });
        }
    }

    static async deleteOpenQuestion(req: Request, res: Response) {
        try {
            await ReportingService.deleteOpenQuestion(req.params.id);
            res.json({ message: 'Open question deleted successfully' });
        } catch (error) {
            res.status(500).json({ error: 'Failed to delete open question' });
        }
    }

    // ========================================
    // RESOURCES CONTROLLERS
    // ========================================
    
    static async getAllResources(req: Request, res: Response) {
        try {
            const { organizationId, projectId } = req.query;
            const resources = await ReportingService.getResources(
                organizationId as string | undefined,
                projectId as string | undefined
            );
            res.json(resources);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch resources' });
        }
    }

    static async getResourceById(req: Request, res: Response) {
        try {
            const resource = await ReportingService.getResourceById(req.params.id);
            res.json(resource);
        } catch (error) {
            res.status(404).json({ error: 'Resource not found' });
        }
    }

    static async createResource(req: Request, res: Response) {
        try {
            const resource = await ReportingService.createResource(req.body);
            res.status(201).json(resource);
        } catch (error) {
            res.status(400).json({ error: 'Failed to create resource' });
        }
    }

    static async updateResource(req: Request, res: Response) {
        try {
            const resource = await ReportingService.updateResource(req.params.id, req.body);
            res.json(resource);
        } catch (error) {
            res.status(400).json({ error: 'Failed to update resource' });
        }
    }

    static async deleteResource(req: Request, res: Response) {
        try {
            await ReportingService.deleteResource(req.params.id);
            res.json({ message: 'Resource deleted successfully' });
        } catch (error) {
            res.status(500).json({ error: 'Failed to delete resource' });
        }
    }

    // ========================================
    // SYSTEMS CONTROLLERS
    // ========================================
    
    static async getAllSystems(req: Request, res: Response) {
        try {
            const { organizationId, projectId } = req.query;
            const systems = await ReportingService.getSystems(
                organizationId as string | undefined,
                projectId as string | undefined
            );
            res.json(systems);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch systems' });
        }
    }

    static async getSystemById(req: Request, res: Response) {
        try {
            const system = await ReportingService.getSystemById(req.params.id);
            res.json(system);
        } catch (error) {
            res.status(404).json({ error: 'System not found' });
        }
    }

    static async createSystem(req: Request, res: Response) {
        try {
            const system = await ReportingService.createSystem(req.body);
            res.status(201).json(system);
        } catch (error) {
            res.status(400).json({ error: 'Failed to create system' });
        }
    }

    static async updateSystem(req: Request, res: Response) {
        try {
            const system = await ReportingService.updateSystem(req.params.id, req.body);
            res.json(system);
        } catch (error) {
            res.status(400).json({ error: 'Failed to update system' });
        }
    }

    static async deleteSystem(req: Request, res: Response) {
        try {
            await ReportingService.deleteSystem(req.params.id);
            res.json({ message: 'System deleted successfully' });
        } catch (error) {
            res.status(500).json({ error: 'Failed to delete system' });
        }
    }

    // ========================================
    // UPDATES CONTROLLERS
    // ========================================
    
    static async getAllUpdates(req: Request, res: Response) {
        try {
            const { organizationId, projectId } = req.query;
            const updates = await ReportingService.getUpdates(
                organizationId as string | undefined,
                projectId as string | undefined
            );
            res.json(updates);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch updates' });
        }
    }

    static async getUpdateById(req: Request, res: Response) {
        try {
            const update = await ReportingService.getUpdateById(req.params.id);
            res.json(update);
        } catch (error) {
            res.status(404).json({ error: 'Update not found' });
        }
    }

    static async createUpdate(req: Request, res: Response) {
        try {
            const update = await ReportingService.createUpdate(req.body);
            res.status(201).json(update);
        } catch (error) {
            res.status(400).json({ error: 'Failed to create update' });
        }
    }

    static async updateUpdate(req: Request, res: Response) {
        try {
            const update = await ReportingService.updateUpdate(req.params.id, req.body);
            res.json(update);
        } catch (error) {
            res.status(400).json({ error: 'Failed to update update' });
        }
    }

    static async deleteUpdate(req: Request, res: Response) {
        try {
            await ReportingService.deleteUpdate(req.params.id);
            res.json({ message: 'Update deleted successfully' });
        } catch (error) {
            res.status(500).json({ error: 'Failed to delete update' });
        }
    }
}