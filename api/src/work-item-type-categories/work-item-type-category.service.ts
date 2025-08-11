import { supabase } from '../config/supabase';

export class WorkItemTypeCategoryService {
  async getAll() {
    const { data, error } = await supabase
      .from('work_item_type_categories')
      .select(`
        *,
        work_item_types (
          id,
          name
        )
      `)
      .order('name', { ascending: true });

    if (error) throw error;
    
    // Transform data to include type_name for display
    return data?.map(category => ({
      ...category,
      type_name: category.work_item_types?.name || ''
    }));
  }

  async getById(id: number) {
    const { data, error } = await supabase
      .from('work_item_type_categories')
      .select(`
        *,
        work_item_types (
          id,
          name
        )
      `)
      .eq('id', id)
      .single();

    if (error) throw error;
    
    return {
      ...data,
      type_name: data.work_item_types?.name || ''
    };
  }

  async getByTypeId(typeId: number) {
    const { data, error } = await supabase
      .from('work_item_type_categories')
      .select('*')
      .eq('type_id', typeId)
      .order('name', { ascending: true });

    if (error) throw error;
    return data;
  }

  async create(category: any) {
    const { data, error } = await supabase
      .from('work_item_type_categories')
      .insert(category)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async update(id: number, category: any) {
    const { data, error } = await supabase
      .from('work_item_type_categories')
      .update(category)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async delete(id: number) {
    const { error } = await supabase
      .from('work_item_type_categories')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
}