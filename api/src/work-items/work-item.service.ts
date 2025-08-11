import { supabaseAdmin } from '../config/supabase';
import { WorkItem, CreateWorkItemDto, UpdateWorkItemDto } from '../types/work-item';

export class WorkItemService {
    static async getAll(): Promise<WorkItem[]> {
        try {
            const { data, error } = await supabaseAdmin
                .from('work_items')
                .select(`
                    *,
                    issue_type:issue_types(id, name, description, icon, color)
                `)
                .order('created_at', { ascending: false });

            if (error) {
                console.error('Error fetching work items:', error);
                throw new Error(`Failed to fetch work items: ${error.message}`);
            }

            return data || [];
        } catch (error) {
            console.error('Unexpected error in getAll:', error);
            throw error;
        }
    }

    static async getById(id: string): Promise<WorkItem | null> {
        try {
            const { data, error } = await supabaseAdmin
                .from('work_items')
                .select(`
                    *,
                    issue_type:issue_types(id, name, description, icon, color)
                `)
                .eq('id', id)
                .single();

            if (error) {
                if (error.code === 'PGRST116') {
                    // No rows returned
                    return null;
                }
                console.error('Error fetching work item:', error);
                throw new Error(`Failed to fetch work item: ${error.message}`);
            }

            return data;
        } catch (error) {
            console.error('Unexpected error in getById:', error);
            throw error;
        }
    }

    static async create(data: CreateWorkItemDto): Promise<WorkItem> {
        try {
            const { data: newWorkItem, error } = await supabaseAdmin
                .from('work_items')
                .insert(data)
                .select()
                .single();

            if (error) {
                console.error('Error creating work item:', error);
                throw new Error(`Failed to create work item: ${error.message}`);
            }

            return newWorkItem;
        } catch (error) {
            console.error('Unexpected error in create:', error);
            throw error;
        }
    }

    static async update(id: string, data: UpdateWorkItemDto): Promise<WorkItem | null> {
        try {
            // Update the updated_at timestamp
            const updateData = {
                ...data,
                updated_at: new Date().toISOString()
            };

            const { data: updatedWorkItem, error } = await supabaseAdmin
                .from('work_items')
                .update(updateData)
                .eq('id', id)
                .select()
                .single();

            if (error) {
                if (error.code === 'PGRST116') {
                    // No rows returned
                    return null;
                }
                console.error('Error updating work item:', error);
                throw new Error(`Failed to update work item: ${error.message}`);
            }

            return updatedWorkItem;
        } catch (error) {
            console.error('Unexpected error in update:', error);
            throw error;
        }
    }

    static async delete(id: string): Promise<{ id: string }> {
        try {
            const { error } = await supabaseAdmin
                .from('work_items')
                .delete()
                .eq('id', id);

            if (error) {
                console.error('Error deleting work item:', error);
                throw new Error(`Failed to delete work item: ${error.message}`);
            }

            return { id };
        } catch (error) {
            console.error('Unexpected error in delete:', error);
            throw error;
        }
    }

    // Additional utility methods

    static async getByProjectId(projectId: string): Promise<WorkItem[]> {
        try {
            const { data, error } = await supabaseAdmin
                .from('work_items')
                .select(`
                    *,
                    issue_type:issue_types(id, name, description, icon, color)
                `)
                .eq('project_id', projectId)
                .order('created_at', { ascending: false });

            if (error) {
                console.error('Error fetching work items by project:', error);
                throw new Error(`Failed to fetch work items by project: ${error.message}`);
            }

            return data || [];
        } catch (error) {
            console.error('Unexpected error in getByProjectId:', error);
            throw error;
        }
    }

    static async getByFeatureId(featureId: string): Promise<WorkItem[]> {
        try {
            const { data, error } = await supabaseAdmin
                .from('work_items')
                .select(`
                    *,
                    issue_type:issue_types(id, name, description, icon, color)
                `)
                .eq('feature_id', featureId)
                .order('created_at', { ascending: false });

            if (error) {
                console.error('Error fetching work items by feature:', error);
                throw new Error(`Failed to fetch work items by feature: ${error.message}`);
            }

            return data || [];
        } catch (error) {
            console.error('Unexpected error in getByFeatureId:', error);
            throw error;
        }
    }

    static async getByAssignee(assigneeId: string): Promise<WorkItem[]> {
        try {
            const { data, error } = await supabaseAdmin
                .from('work_items')
                .select(`
                    *,
                    issue_type:issue_types(id, name, description, icon, color)
                `)
                .eq('assigned_to', assigneeId)
                .order('created_at', { ascending: false });

            if (error) {
                console.error('Error fetching work items by assignee:', error);
                throw new Error(`Failed to fetch work items by assignee: ${error.message}`);
            }

            return data || [];
        } catch (error) {
            console.error('Unexpected error in getByAssignee:', error);
            throw error;
        }
    }

    static async updateStatus(id: string, status: string): Promise<WorkItem | null> {
        try {
            const updateData: UpdateWorkItemDto = {
                status,
                updated_at: new Date().toISOString()
            };

            // If status is changing to "Started", set started_at
            if (status === 'in_progress' || status === 'Started') {
                updateData.started_at = new Date().toISOString();
            }

            // If status is changing to "Completed" or "Done", set completed_at
            if (status === 'completed' || status === 'Done' || status === 'pass') {
                updateData.completed_at = new Date().toISOString();
            }

            const { data: updatedWorkItem, error } = await supabaseAdmin
                .from('work_items')
                .update(updateData)
                .eq('id', id)
                .select()
                .single();

            if (error) {
                if (error.code === 'PGRST116') {
                    return null;
                }
                console.error('Error updating work item status:', error);
                throw new Error(`Failed to update work item status: ${error.message}`);
            }

            return updatedWorkItem;
        } catch (error) {
            console.error('Unexpected error in updateStatus:', error);
            throw error;
        }
    }
}