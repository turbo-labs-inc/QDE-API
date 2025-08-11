import { SupabaseClient } from '@supabase/supabase-js';

/**
 * Applies organization and project filters to a Supabase query
 * @param query The base Supabase query
 * @param tableName The name of the table being queried
 * @param organizationId Optional organization ID filter
 * @param projectId Optional project ID filter
 * @returns The filtered query
 */
export function applyOrgProjectFilters<T>(
    query: any,
    tableName: string,
    organizationId?: string,
    projectId?: string
): any {
    // Tables that have project_id
    const projectTables = [
        'components', 'energy_snapshots', 'features', 'milestones',
        'modules', 'objects', 'open_questions', 'resources',
        'systems', 'updates', 'work_items', 'artifacts'
    ];

    // Tables that have organization_id  
    const orgTables = ['users'];

    // Apply project filter
    if (projectId && projectTables.includes(tableName)) {
        query = query.eq('project_id', projectId);
    }

    // Apply organization filter for direct org tables
    if (organizationId && orgTables.includes(tableName)) {
        query = query.eq('organization_id', organizationId);
    }

    // For project-based tables, filter by organization through project relationship
    if (organizationId && !projectId && projectTables.includes(tableName)) {
        // We need to join with projects table to filter by organization
        query = query.select(`
            *,
            project:project_id!inner (
                id,
                customer_id
            )
        `);
        query = query.eq('project.customer_id', organizationId);
    }

    // Special case for projects table
    if (tableName === 'projects' && organizationId) {
        query = query.eq('customer_id', organizationId);
    }

    return query;
}

/**
 * Extracts the actual data from the query result, handling joined data
 * @param data The query result data
 * @param tableName The name of the table
 * @returns The cleaned data
 */
export function cleanFilteredData(data: any[], tableName: string): any[] {
    if (!data) return [];
    
    // If we joined with project for org filtering, remove the nested project data
    return data.map(item => {
        if (item.project && typeof item.project === 'object') {
            const { project, ...rest } = item;
            return rest;
        }
        return item;
    });
}