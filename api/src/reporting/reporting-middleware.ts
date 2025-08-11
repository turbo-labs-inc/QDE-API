import { Request, Response, NextFunction } from 'express';

/**
 * Middleware to extract organization and project filters from query params
 * and make them available in res.locals
 */
export function extractOrgProjectFilters(req: Request, res: Response, next: NextFunction) {
    const { organizationId, projectId } = req.query;
    
    res.locals.organizationId = organizationId as string | undefined;
    res.locals.projectId = projectId as string | undefined;
    
    next();
}