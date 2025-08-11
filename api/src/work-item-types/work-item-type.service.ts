import { supabase } from '../config/supabase';

export class WorkItemTypeService {
  async getAll() {
    const { data, error } = await supabase
      .from('work_item_types')
      .select('*')
      .order('name', { ascending: true });

    if (error) throw error;
    return data;
  }

  async getById(id: number) {
    const { data, error } = await supabase
      .from('work_item_types')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  }

  async create(workItemType: any) {
    const { data, error } = await supabase
      .from('work_item_types')
      .insert(workItemType)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async update(id: number, workItemType: any) {
    const { data, error } = await supabase
      .from('work_item_types')
      .update(workItemType)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async delete(id: number) {
    const { error } = await supabase
      .from('work_item_types')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
}