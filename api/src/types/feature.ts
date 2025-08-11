export interface Feature {
  id: string;
  project_id: string;
  milestone_id: string;
  feature_id: string;
  name: string;
  summary: string;
  details: string;
  priority: string;
  created_at: string;
  updated_at: string;
  total_energy: number;
  baseline_energy: number;
  status: string;
  owner_id: string;
  initial_energy_estimate: number;
  pm_reward_points: number;
  approval_status: string;
}

export interface CreateFeatureDto {
  project_id: string;
  milestone_id: string;
  feature_id: string;
  name: string;
  summary: string;
  details: string;
  priority: string;
  total_energy?: number;
  baseline_energy?: number;
  status?: string;
  owner_id?: string;
  initial_energy_estimate?: number;
  pm_reward_points?: number;
  approval_status?: string;
}

export interface UpdateFeatureDto {
  project_id?: string;
  milestone_id?: string;
  feature_id?: string;
  name?: string;
  summary?: string;
  details?: string;
  priority?: string;
  total_energy?: number;
  baseline_energy?: number;
  status?: string;
  owner_id?: string;
  initial_energy_estimate?: number;
  pm_reward_points?: number;
  approval_status?: string;
}