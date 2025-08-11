export interface Resource {
  id: string; // uuid
  name: string;
  type?: string | null;
  description?: string | null;
  url?: string | null;
  project_id?: string | null; // uuid
  is_external?: boolean | null;
  is_active?: boolean | null;
  created_at?: string | null; // timestamp with time zone
  updated_at?: string | null; // timestamp with time zone
}

export interface CreateResourceDto {
  name: string;
  type?: string | null;
  description?: string | null;
  url?: string | null;
  project_id?: string | null;
  is_external?: boolean | null;
  is_active?: boolean | null;
}

export interface UpdateResourceDto extends Partial<CreateResourceDto> {}

// View types for enriched data
export interface ResourceWithDetails extends Resource {
  project_name?: string;
}