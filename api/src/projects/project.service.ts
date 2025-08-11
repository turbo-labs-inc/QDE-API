import { supabaseAdmin } from '../config/supabase';

export class ProjectService {
    static async getAll() {
        const { data, error } = await supabaseAdmin
            .from('projects')
            .select('*')
            .order('created_at', { ascending: false });
        
        if (error) throw error;
        return data || [];
    }

    static async getById(id: string) {
        const { data, error } = await supabaseAdmin
            .from('projects')
            .select('*')
            .eq('id', id)
            .single();
        
        if (error) throw error;
        return data;
    }

    static async create(data: any) {
        const { data: newProject, error } = await supabaseAdmin
            .from('projects')
            .insert(data)
            .select()
            .single();
        
        if (error) throw error;
        return newProject;
    }

    static async update(id: string, data: any) {
        const { data: updatedProject, error } = await supabaseAdmin
            .from('projects')
            .update(data)
            .eq('id', id)
            .select()
            .single();
        
        if (error) throw error;
        return updatedProject;
    }

    static async delete(id: string) {
        const { error } = await supabaseAdmin
            .from('projects')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        return { id };
    }
}