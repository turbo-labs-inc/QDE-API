import { supabaseAdmin } from '../config/supabase';
import { TeamMember, CreateTeamMemberDto, UpdateTeamMemberDto } from '../types/team-member';

export class TeamMemberService {
    static async getAll(): Promise<TeamMember[]> {
        try {
            const { data, error } = await supabaseAdmin
                .from('users')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) {
                throw new Error(`Failed to fetch team members: ${error.message}`);
            }

            return data || [];
        } catch (error) {
            console.error('Error in getAll:', error);
            throw error;
        }
    }

    static async getById(id: string): Promise<TeamMember | null> {
        try {
            const { data, error } = await supabaseAdmin
                .from('users')
                .select('*')
                .eq('id', id)
                .single();

            if (error) {
                if (error.code === 'PGRST116') {
                    return null; // Not found
                }
                throw new Error(`Failed to fetch team member: ${error.message}`);
            }

            return data;
        } catch (error) {
            console.error('Error in getById:', error);
            throw error;
        }
    }

    static async create(data: CreateTeamMemberDto): Promise<TeamMember> {
        try {
            const { data: newTeamMember, error } = await supabaseAdmin
                .from('users')
                .insert({
                    ...data,
                    is_active: data.is_active ?? true,
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString()
                })
                .select()
                .single();

            if (error) {
                throw new Error(`Failed to create team member: ${error.message}`);
            }

            return newTeamMember;
        } catch (error) {
            console.error('Error in create:', error);
            throw error;
        }
    }

    static async update(id: string, data: UpdateTeamMemberDto): Promise<TeamMember | null> {
        try {
            const { data: updatedTeamMember, error } = await supabaseAdmin
                .from('users')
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
                throw new Error(`Failed to update team member: ${error.message}`);
            }

            return updatedTeamMember;
        } catch (error) {
            console.error('Error in update:', error);
            throw error;
        }
    }

    static async delete(id: string): Promise<{ id: string }> {
        try {
            const { error } = await supabaseAdmin
                .from('users')
                .delete()
                .eq('id', id);

            if (error) {
                throw new Error(`Failed to delete team member: ${error.message}`);
            }

            return { id };
        } catch (error) {
            console.error('Error in delete:', error);
            throw error;
        }
    }
}
