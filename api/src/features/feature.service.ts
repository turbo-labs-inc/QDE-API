import { supabaseAdmin } from '../config/supabase';
import { Feature, CreateFeatureDto, UpdateFeatureDto } from '../types/feature';

export class FeatureService {
    static async getAll(): Promise<Feature[]> {
        try {
            const { data, error } = await supabaseAdmin
                .from('features')
                .select(`
                    *,
                    milestone:milestones(id, name, description, status, target_date)
                `)
                .order('created_at', { ascending: false });

            if (error) {
                console.error('Error fetching features:', error);
                throw new Error(`Failed to fetch features: ${error.message}`);
            }

            return data || [];
        } catch (error) {
            console.error('Error in getAll:', error);
            throw error;
        }
    }

    static async getById(id: string): Promise<Feature | null> {
        try {
            const { data, error } = await supabaseAdmin
                .from('features')
                .select('*')
                .eq('id', id)
                .single();

            if (error) {
                if (error.code === 'PGRST116') {
                    // No rows returned
                    return null;
                }
                console.error('Error fetching feature:', error);
                throw new Error(`Failed to fetch feature: ${error.message}`);
            }

            return data;
        } catch (error) {
            console.error('Error in getById:', error);
            throw error;
        }
    }

    static async create(data: CreateFeatureDto): Promise<Feature> {
        try {
            const { data: newFeature, error } = await supabaseAdmin
                .from('features')
                .insert(data)
                .select()
                .single();

            if (error) {
                console.error('Error creating feature:', error);
                throw new Error(`Failed to create feature: ${error.message}`);
            }

            return newFeature;
        } catch (error) {
            console.error('Error in create:', error);
            throw error;
        }
    }

    static async update(id: string, data: UpdateFeatureDto): Promise<Feature | null> {
        try {
            const { data: updatedFeature, error } = await supabaseAdmin
                .from('features')
                .update({
                    ...data,
                    updated_at: new Date().toISOString()
                })
                .eq('id', id)
                .select()
                .single();

            if (error) {
                if (error.code === 'PGRST116') {
                    // No rows returned
                    return null;
                }
                console.error('Error updating feature:', error);
                throw new Error(`Failed to update feature: ${error.message}`);
            }

            return updatedFeature;
        } catch (error) {
            console.error('Error in update:', error);
            throw error;
        }
    }

    static async delete(id: string): Promise<{ id: string }> {
        try {
            const { error } = await supabaseAdmin
                .from('features')
                .delete()
                .eq('id', id);

            if (error) {
                console.error('Error deleting feature:', error);
                throw new Error(`Failed to delete feature: ${error.message}`);
            }

            return { id };
        } catch (error) {
            console.error('Error in delete:', error);
            throw error;
        }
    }

    static async getAllWithWorkItems(projectId?: string, milestoneId?: string): Promise<any[]> {
        try {
            // First get all features with milestone relationship
            let query = supabaseAdmin
                .from('features')
                .select(`
                    *,
                    milestone:milestones(id, name, description, status, target_date)
                `);
            
            // Filter by project_id if provided
            if (projectId) {
                query = query.eq('project_id', projectId);
            }
            
            // Filter by milestone_id if provided
            if (milestoneId) {
                query = query.eq('milestone_id', milestoneId);
            }
            
            const { data: features, error: featuresError } = await query
                .order('created_at', { ascending: false });

            if (featuresError) {
                console.error('Error fetching features:', featuresError);
                throw new Error(`Failed to fetch features: ${featuresError.message}`);
            }

            // Then get all work items
            let workItemsQuery = supabaseAdmin
                .from('work_items')
                .select('*');
            
            // Filter work items by project_id if provided
            if (projectId) {
                workItemsQuery = workItemsQuery.eq('project_id', projectId);
            }
            
            const { data: workItems, error: workItemsError } = await workItemsQuery
                .order('created_at', { ascending: false });

            if (workItemsError) {
                console.error('Error fetching work items:', workItemsError);
                throw new Error(`Failed to fetch work items: ${workItemsError.message}`);
            }

            // Group work items by feature_id and attach them as children
            const featuresWithChildren = (features || []).map(feature => {
                const childWorkItems = (workItems || []).filter(item => item.feature_id === feature.id);
                return {
                    ...feature,
                    children: childWorkItems
                };
            });

            return featuresWithChildren;
        } catch (error) {
            console.error('Error in getAllWithWorkItems:', error);
            throw error;
        }
    }
}
