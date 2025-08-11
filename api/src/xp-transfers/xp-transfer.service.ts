import { supabaseAdmin } from '../config/supabase';

export class XpTransferService {
    static async getAll() {
        const { data, error } = await supabaseAdmin
            .from('xp_transfers')
            .select('*')
            .order('created_at', { ascending: false });
        
        if (error) throw error;
        return data || [];
    }

    static async getById(id: string) {
        const { data, error } = await supabaseAdmin
            .from('xp_transfers')
            .select('*')
            .eq('id', id)
            .single();
        
        if (error) throw error;
        return data;
    }

    static async create(data: any) {
        const { data: newXpTransfer, error } = await supabaseAdmin
            .from('xp_transfers')
            .insert(data)
            .select()
            .single();
        
        if (error) throw error;
        return newXpTransfer;
    }

    static async update(id: string, data: any) {
        const { data: updatedXpTransfer, error } = await supabaseAdmin
            .from('xp_transfers')
            .update(data)
            .eq('id', id)
            .select()
            .single();
        
        if (error) throw error;
        return updatedXpTransfer;
    }

    static async delete(id: string) {
        const { error } = await supabaseAdmin
            .from('xp_transfers')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        return { id };
    }
}