import { supabaseAdmin } from '../config/supabase';
import { Milestone, CreateMilestoneDto, UpdateMilestoneDto } from '../types/milestone';

export class MilestoneService {
    static async getAll(projectId?: string): Promise<Milestone[]> {
        try {
            let query = supabaseAdmin
                .from('milestones')
                .select('*');
            
            // Filter by project_id if provided
            if (projectId) {
                query = query.eq('project_id', projectId);
            }
            
            const { data, error } = await query
                .order('created_at', { ascending: false });

            if (error) {
                console.error('Error fetching milestones:', error);
                throw new Error('Failed to fetch milestones');
            }

            return data || [];
        } catch (error) {
            console.error('Error in getAll:', error);
            throw error;
        }
    }

    static async getById(id: string): Promise<Milestone | null> {
        try {
            const { data, error } = await supabaseAdmin
                .from('milestones')
                .select('*')
                .eq('id', id)
                .single();

            if (error) {
                if (error.code === 'PGRST116') {
                    return null; // Not found
                }
                console.error('Error fetching milestone:', error);
                throw new Error('Failed to fetch milestone');
            }

            return data;
        } catch (error) {
            console.error('Error in getById:', error);
            throw error;
        }
    }

    static async create(data: CreateMilestoneDto): Promise<Milestone> {
        try {
            const { data: milestone, error } = await supabaseAdmin
                .from('milestones')
                .insert([{
                    ...data,
                    status: data.status || 'not_started',
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString()
                }])
                .select()
                .single();

            if (error) {
                console.error('Error creating milestone:', error);
                throw new Error('Failed to create milestone');
            }

            return milestone;
        } catch (error) {
            console.error('Error in create:', error);
            throw error;
        }
    }

    static async update(id: string, data: UpdateMilestoneDto): Promise<Milestone | null> {
        try {
            const { data: milestone, error } = await supabaseAdmin
                .from('milestones')
                .update({
                    ...data,
                    updated_at: new Date().toISOString()
                })
                .eq('id', id)
                .select()
                .single();

            if (error) {
                if (error.code === 'PGRST116') {
                    return null; // Not found
                }
                console.error('Error updating milestone:', error);
                throw new Error('Failed to update milestone');
            }

            return milestone;
        } catch (error) {
            console.error('Error in update:', error);
            throw error;
        }
    }

    static async delete(id: string): Promise<{ id: string } | null> {
        try {
            const { error } = await supabaseAdmin
                .from('milestones')
                .delete()
                .eq('id', id);

            if (error) {
                if (error.code === 'PGRST116') {
                    return null; // Not found
                }
                console.error('Error deleting milestone:', error);
                throw new Error('Failed to delete milestone');
            }

            return { id };
        } catch (error) {
            console.error('Error in delete:', error);
            throw error;
        }
    }
}
