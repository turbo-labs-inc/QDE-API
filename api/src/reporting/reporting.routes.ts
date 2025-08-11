import { Router } from 'express';
import { ReportingController } from './reporting.controller';
import { ReportingService } from './reporting.service';

const router = Router();

/**
 * Consolidated Reporting Routes
 * All REST endpoints for reporting-related tables
 */

// ========================================
// ARTIFACTS ROUTES - /api/reporting/artifacts
// ========================================
router.get('/artifacts', ReportingController.getAllArtifacts);
router.get('/artifacts/:id', ReportingController.getArtifactById);
router.post('/artifacts', ReportingController.createArtifact);
router.put('/artifacts/:id', ReportingController.updateArtifact);
router.delete('/artifacts/:id', ReportingController.deleteArtifact);

// ========================================
// COMPONENTS ROUTES - /api/reporting/components
// ========================================
router.get('/components', ReportingController.getAllComponents);
router.get('/components/:id', ReportingController.getComponentById);
router.post('/components', ReportingController.createComponent);
router.put('/components/:id', ReportingController.updateComponent);
router.delete('/components/:id', ReportingController.deleteComponent);

// ========================================
// MODULES ROUTES - /api/reporting/modules
// ========================================
router.get('/modules', ReportingController.getAllModules);
router.get('/modules/:id', ReportingController.getModuleById);
router.post('/modules', ReportingController.createModule);
router.put('/modules/:id', ReportingController.updateModule);
router.delete('/modules/:id', ReportingController.deleteModule);

// ========================================
// OBJECTS ROUTES - /api/reporting/objects
// ========================================
router.get('/objects', ReportingController.getAllObjects);
router.get('/objects/:id', ReportingController.getObjectById);
router.post('/objects', ReportingController.createObject);
router.put('/objects/:id', ReportingController.updateObject);
router.delete('/objects/:id', ReportingController.deleteObject);

// ========================================
// ACTIVITY LOGS ROUTES - /api/reporting/activity-logs
// ========================================
router.get('/activity-logs', ReportingController.getAllActivityLogs);
router.get('/activity-logs/:id', ReportingController.getActivityLogById);
router.post('/activity-logs', ReportingController.createActivityLog);
router.put('/activity-logs/:id', ReportingController.updateActivityLog);
router.delete('/activity-logs/:id', ReportingController.deleteActivityLog);

// ========================================
// OPEN QUESTIONS ROUTES - /api/reporting/open-questions
// ========================================
router.get('/open-questions', ReportingController.getAllOpenQuestions);
router.get('/open-questions/:id', ReportingController.getOpenQuestionById);
router.post('/open-questions', ReportingController.createOpenQuestion);
router.put('/open-questions/:id', ReportingController.updateOpenQuestion);
router.delete('/open-questions/:id', ReportingController.deleteOpenQuestion);

// ========================================
// RESOURCES ROUTES - /api/reporting/resources
// ========================================
router.get('/resources', ReportingController.getAllResources);
router.get('/resources/:id', ReportingController.getResourceById);
router.post('/resources', ReportingController.createResource);
router.put('/resources/:id', ReportingController.updateResource);
router.delete('/resources/:id', ReportingController.deleteResource);

// ========================================
// SYSTEMS ROUTES - /api/reporting/systems
// ========================================
router.get('/systems', ReportingController.getAllSystems);
router.get('/systems/:id', ReportingController.getSystemById);
router.post('/systems', ReportingController.createSystem);
router.put('/systems/:id', ReportingController.updateSystem);
router.delete('/systems/:id', ReportingController.deleteSystem);

// ========================================
// UPDATES ROUTES - /api/reporting/updates
// ========================================
router.get('/updates', ReportingController.getAllUpdates);
router.get('/updates/:id', ReportingController.getUpdateById);
router.post('/updates', ReportingController.createUpdate);
router.put('/updates/:id', ReportingController.updateUpdate);
router.delete('/updates/:id', ReportingController.deleteUpdate);

// ========================================
// PROJECTS ROUTES - /api/reporting/projects
// ========================================
router.get('/projects', async (req, res) => {
    try {
        const { organizationId } = req.query;
        const projects = await ReportingService.getProjects(organizationId as string);
        res.json(projects);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch projects' });
    }
});
router.get('/projects/:id', async (req, res) => {
    try {
        const project = await ReportingService.getProjectById(req.params.id);
        res.json(project);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch project' });
    }
});
router.post('/projects', async (req, res) => {
    try {
        const project = await ReportingService.createProject(req.body);
        res.status(201).json(project);
    } catch (error) {
        res.status(400).json({ error: 'Failed to create project' });
    }
});
router.put('/projects/:id', async (req, res) => {
    try {
        const project = await ReportingService.updateProject(req.params.id, req.body);
        res.json(project);
    } catch (error) {
        res.status(400).json({ error: 'Failed to update project' });  
    }
});
router.delete('/projects/:id', async (req, res) => {
    try {
        await ReportingService.deleteProject(req.params.id);
        res.json({ message: 'Project deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete project' });
    }
});

// ========================================
// ORGANIZATIONS ROUTES - /api/reporting/organizations
// ========================================
router.get('/organizations', async (req, res) => {
    try {
        const organizations = await ReportingService.getOrganizations();
        res.json(organizations);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch organizations' });
    }
});
router.get('/organizations/:id', async (req, res) => {
    try {
        const organization = await ReportingService.getOrganizationById(req.params.id);
        res.json(organization);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch organization' });
    }
});
router.post('/organizations', async (req, res) => {
    try {
        const organization = await ReportingService.createOrganization(req.body);
        res.status(201).json(organization);
    } catch (error) {
        res.status(400).json({ error: 'Failed to create organization' });
    }
});
router.put('/organizations/:id', async (req, res) => {
    try {
        const organization = await ReportingService.updateOrganization(req.params.id, req.body);
        res.json(organization);
    } catch (error) {
        res.status(400).json({ error: 'Failed to update organization' });
    }
});
router.delete('/organizations/:id', async (req, res) => {
    try {
        await ReportingService.deleteOrganization(req.params.id);
        res.json({ message: 'Organization deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete organization' });
    }
});

// ========================================
// TEAM MEMBERS ROUTES - /api/reporting/team-members
// ========================================
router.get('/team-members', async (req, res) => {
    try {
        const teamMembers = await ReportingService.getTeamMembers();
        res.json(teamMembers);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch team members' });
    }
});
router.get('/team-members/:id', async (req, res) => {
    try {
        const teamMember = await ReportingService.getTeamMemberById(req.params.id);
        res.json(teamMember);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch team member' });
    }
});
router.post('/team-members', async (req, res) => {
    try {
        const teamMember = await ReportingService.createTeamMember(req.body);
        res.status(201).json(teamMember);
    } catch (error) {
        res.status(400).json({ error: 'Failed to create team member' });
    }
});
router.put('/team-members/:id', async (req, res) => {
    try {
        const teamMember = await ReportingService.updateTeamMember(req.params.id, req.body);
        res.json(teamMember);
    } catch (error) {
        res.status(400).json({ error: 'Failed to update team member' });
    }
});
router.delete('/team-members/:id', async (req, res) => {
    try {
        await ReportingService.deleteTeamMember(req.params.id);
        res.json({ message: 'Team member deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete team member' });
    }
});

// ========================================
// MILESTONES ROUTES - /api/reporting/milestones
// ========================================
router.get('/milestones', async (req, res) => {
    try {
        const milestones = await ReportingService.getMilestones();
        res.json(milestones);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch milestones' });
    }
});
router.get('/milestones/:id', async (req, res) => {
    try {
        const milestone = await ReportingService.getMilestoneById(req.params.id);
        res.json(milestone);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch milestone' });
    }
});
router.post('/milestones', async (req, res) => {
    try {
        const milestone = await ReportingService.createMilestone(req.body);
        res.status(201).json(milestone);
    } catch (error) {
        res.status(400).json({ error: 'Failed to create milestone' });
    }
});
router.put('/milestones/:id', async (req, res) => {
    try {
        const milestone = await ReportingService.updateMilestone(req.params.id, req.body);
        res.json(milestone);
    } catch (error) {
        res.status(400).json({ error: 'Failed to update milestone' });
    }
});
router.delete('/milestones/:id', async (req, res) => {
    try {
        await ReportingService.deleteMilestone(req.params.id);
        res.json({ message: 'Milestone deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete milestone' });
    }
});

// ========================================
// FEATURES ROUTES - /api/reporting/features
// ========================================
router.get('/features', async (req, res) => {
    try {
        const features = await ReportingService.getFeatures();
        res.json(features);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch features' });
    }
});
router.get('/features/:id', async (req, res) => {
    try {
        const feature = await ReportingService.getFeatureById(req.params.id);
        res.json(feature);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch feature' });
    }
});
router.post('/features', async (req, res) => {
    try {
        const feature = await ReportingService.createFeature(req.body);
        res.status(201).json(feature);
    } catch (error) {
        res.status(400).json({ error: 'Failed to create feature' });
    }
});
router.put('/features/:id', async (req, res) => {
    try {
        const feature = await ReportingService.updateFeature(req.params.id, req.body);
        res.json(feature);
    } catch (error) {
        res.status(400).json({ error: 'Failed to update feature' });
    }
});
router.delete('/features/:id', async (req, res) => {
    try {
        await ReportingService.deleteFeature(req.params.id);
        res.json({ message: 'Feature deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete feature' });
    }
});

// ========================================
// ISSUE TYPES ROUTES - /api/reporting/issue-types
// ========================================
router.get('/issue-types', async (req, res) => {
    try {
        const issueTypes = await ReportingService.getIssueTypes();
        res.json(issueTypes);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch issue types' });
    }
});

router.get('/issue-types/:id', async (req, res) => {
    try {
        const issueType = await ReportingService.getIssueTypeById(req.params.id);
        res.json(issueType);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch issue type' });
    }
});

router.post('/issue-types', async (req, res) => {
    try {
        const issueType = await ReportingService.createIssueType(req.body);
        res.status(201).json(issueType);
    } catch (error) {
        res.status(400).json({ error: 'Failed to create issue type' });
    }
});

router.put('/issue-types/:id', async (req, res) => {
    try {
        const issueType = await ReportingService.updateIssueType(req.params.id, req.body);
        res.json(issueType);
    } catch (error) {
        res.status(400).json({ error: 'Failed to update issue type' });
    }
});

router.delete('/issue-types/:id', async (req, res) => {
    try {
        await ReportingService.deleteIssueType(req.params.id);
        res.json({ message: 'Issue type deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete issue type' });
    }
});

// ========================================
// WORK ITEMS ROUTES - /api/reporting/work-items
// ========================================
router.get('/work-items', async (req, res) => {
    try {
        const { organizationId, projectId } = req.query;
        const workItems = await ReportingService.getWorkItems(
            organizationId as string,
            projectId as string
        );
        res.json(workItems);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch work items' });
    }
});
router.get('/work-items/:id', async (req, res) => {
    try {
        const workItem = await ReportingService.getWorkItemById(req.params.id);
        res.json(workItem);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch work item' });
    }
});
router.post('/work-items', async (req, res) => {
    try {
        const workItem = await ReportingService.createWorkItem(req.body);
        res.status(201).json(workItem);
    } catch (error) {
        res.status(400).json({ error: 'Failed to create work item' });
    }
});
router.put('/work-items/:id', async (req, res) => {
    try {
        const workItem = await ReportingService.updateWorkItem(req.params.id, req.body);
        res.json(workItem);
    } catch (error) {
        res.status(400).json({ error: 'Failed to update work item' });
    }
});
router.delete('/work-items/:id', async (req, res) => {
    try {
        await ReportingService.deleteWorkItem(req.params.id);
        res.json({ message: 'Work item deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete work item' });
    }
});

// ========================================
// XP TRANSFERS ROUTES - /api/reporting/xp-transfers
// ========================================
router.get('/xp-transfers', async (req, res) => {
    try {
        const xpTransfers = await ReportingService.getXpTransfers();
        res.json(xpTransfers);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch XP transfers' });
    }
});
router.get('/xp-transfers/:id', async (req, res) => {
    try {
        const xpTransfer = await ReportingService.getXpTransferById(req.params.id);
        res.json(xpTransfer);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch XP transfer' });
    }
});
router.post('/xp-transfers', async (req, res) => {
    try {
        const xpTransfer = await ReportingService.createXpTransfer(req.body);
        res.status(201).json(xpTransfer);
    } catch (error) {
        res.status(400).json({ error: 'Failed to create XP transfer' });
    }
});
router.put('/xp-transfers/:id', async (req, res) => {
    try {
        const xpTransfer = await ReportingService.updateXpTransfer(req.params.id, req.body);
        res.json(xpTransfer);
    } catch (error) {
        res.status(400).json({ error: 'Failed to update XP transfer' });
    }
});
router.delete('/xp-transfers/:id', async (req, res) => {
    try {
        await ReportingService.deleteXpTransfer(req.params.id);
        res.json({ message: 'XP transfer deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete XP transfer' });
    }
});

export { router as reportingRoutes };