export interface System {
  id: string; // uuid
  name: string;
  description?: string | null;
  system_type?: string | null;
  status?: string | null;
  owner_id?: string | null; // uuid
  project_id?: string | null; // uuid
  environment?: string | null;
  version?: string | null;
  created_at?: string | null; // timestamp with time zone
  updated_at?: string | null; // timestamp with time zone
}

export interface CreateSystemDto {
  name: string;
  description?: string | null;
  system_type?: string | null;
  status?: string | null;
  owner_id?: string | null;
  project_id?: string | null;
  environment?: string | null;
  version?: string | null;
}

export interface UpdateSystemDto extends Partial<CreateSystemDto> {}

// View types for enriched data
export interface SystemWithDetails extends System {
  owner_name?: string;
  project_name?: string;
}