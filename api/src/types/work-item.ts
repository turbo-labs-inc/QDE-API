export interface WorkItem {
  id: string; // uuid
  project_id: string; // uuid
  feature_id?: string | null; // uuid
  ac_id?: string | null;
  ac_number?: string | null;
  summary: string;
  detail?: string | null;
  type?: string | null;
  status?: string | null;
  scope_status?: string | null;
  added_scope?: boolean | null;
  reviewed_product_qa?: boolean | null;
  rita_existing_functionality?: string | null;
  created_at: string; // timestamp with time zone
  updated_at: string; // timestamp with time zone
  issue_type_id?: string | null; // uuid
  assigned_to?: string | null; // uuid
  energy_points?: number | null;
  estimated_hours?: number | null;
  actual_hours?: number | null;
  started_at?: string | null; // timestamp with time zone
  completed_at?: string | null; // timestamp with time zone
}

export interface CreateWorkItemDto {
  project_id: string;
  summary: string;
  feature_id?: string | null;
  ac_id?: string | null;
  ac_number?: string | null;
  detail?: string | null;
  type?: string | null;
  status?: string | null;
  scope_status?: string | null;
  added_scope?: boolean | null;
  reviewed_product_qa?: boolean | null;
  rita_existing_functionality?: string | null;
  issue_type_id?: string | null;
  assigned_to?: string | null;
  energy_points?: number | null;
  estimated_hours?: number | null;
  actual_hours?: number | null;
  started_at?: string | null;
  completed_at?: string | null;
}

export interface UpdateWorkItemDto extends Partial<CreateWorkItemDto> {}