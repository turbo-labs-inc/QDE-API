export interface Milestone {
  id: string;
  project_id: string;
  name: string;
  description: string | null;
  start_date: string | null;
  target_date: string | null;
  milestone_number: number | null;
  created_at: string;
  updated_at: string;
  total_energy: number | null;
  baseline_energy: number | null;
  owner_id: string | null;
  planned_start_date: string | null;
  planned_end_date: string | null;
  actual_start_date: string | null;
  actual_end_date: string | null;
}

export interface MilestoneWithDerivedStatus extends Milestone {
  status: 'Not Started' | 'In Progress' | 'Completed';
}

export interface CreateMilestoneDto {
  project_id: string;
  name: string;
  description?: string;
  start_date?: string;
  target_date?: string;
  milestone_number?: number;
  total_energy?: number;
  baseline_energy?: number;
  owner_id?: string;
  planned_start_date?: string;
  planned_end_date?: string;
  actual_start_date?: string;
  actual_end_date?: string;
}

export interface UpdateMilestoneDto {
  name?: string;
  description?: string;
  start_date?: string;
  target_date?: string;
  milestone_number?: number;
  total_energy?: number;
  baseline_energy?: number;
  owner_id?: string;
  planned_start_date?: string;
  planned_end_date?: string;
  actual_start_date?: string;
  actual_end_date?: string;
}