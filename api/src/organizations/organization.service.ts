import { supabaseAdmin } from '../config/supabase';
import { Organization, CreateOrganizationDto, UpdateOrganizationDto } from '../types/organization';

export class OrganizationService {
    static async getAll(): Promise<Organization[]> {
        const { data, error } = await supabaseAdmin
            .from('organizations')
            .select('*')
            .order('created_at', { ascending: false });
        
        if (error) throw error;
        return data || [];
    }

    static async getById(id: string): Promise<Organization> {
        const { data, error } = await supabaseAdmin
            .from('organizations')
            .select('*')
            .eq('id', id)
            .single();
        
        if (error) throw error;
        return data;
    }

    static async create(data: CreateOrganizationDto): Promise<Organization> {
        const { data: newOrganization, error } = await supabaseAdmin
            .from('organizations')
            .insert(data)
            .select()
            .single();
        
        if (error) throw error;
        return newOrganization;
    }

    static async update(id: string, data: UpdateOrganizationDto): Promise<Organization> {
        const { data: updatedOrganization, error } = await supabaseAdmin
            .from('organizations')
            .update({ ...data, updated_at: new Date().toISOString() })
            .eq('id', id)
            .select()
            .single();
        
        if (error) throw error;
        return updatedOrganization;
    }

    static async delete(id: string): Promise<{ id: string }> {
        const { error } = await supabaseAdmin
            .from('organizations')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        return { id };
    }
}
