/**
 * Project type definition matching the database schema
 */
export interface Project {
  /** Unique identifier (UUID) */
  id: string;
  
  /** Reference to the customer/organization */
  customer_id: string;
  
  /** Project name */
  name: string;
  
  /** Project code (short identifier) */
  code: string;
  
  /** Project description */
  description: string;
  
  /** Project start date */
  start_date: string;
  
  /** Project end date */
  end_date: string;
  
  /** Current status of the project */
  status: string;
  
  /** Timestamp when the project was created */
  created_at: string;
  
  /** Timestamp when the project was last updated */
  updated_at: string;
}

/** Type for creating a new project (omits auto-generated fields) */
export type CreateProjectDto = Omit<Project, 'id' | 'created_at' | 'updated_at'>;

/** Type for updating a project (all fields optional except auto-generated) */
export type UpdateProjectDto = Partial<Omit<Project, 'id' | 'created_at' | 'updated_at'>>;