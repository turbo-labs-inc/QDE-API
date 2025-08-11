export interface Update {
  id: string; // uuid
  title: string;
  description?: string | null;
  author_id: string; // uuid
  project_id?: string | null; // uuid
  update_type?: string | null;
  status?: string | null;
  created_at?: string | null; // timestamp with time zone
  updated_at?: string | null; // timestamp with time zone
}

export interface CreateUpdateDto {
  title: string;
  description?: string | null;
  author_id: string;
  project_id?: string | null;
  update_type?: string | null;
  status?: string | null;
}

export interface UpdateUpdateDto extends Partial<CreateUpdateDto> {}

// View types for enriched data
export interface UpdateWithDetails extends Update {
  author_name?: string;
  project_name?: string;
}