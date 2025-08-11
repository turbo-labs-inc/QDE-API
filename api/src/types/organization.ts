/**
 * Organization type definition matching the database schema
 */
export interface Organization {
  /** Unique identifier (UUID) */
  id: string;
  
  /** Organization name */
  name: string;
  
  /** URL of the organization's image/logo */
  image_url?: string;
  
  /** Timestamp when the organization was created */
  created_at: string;
  
  /** Timestamp when the organization was last updated */
  updated_at: string;
}

/**
 * Organization with derived fields for API responses
 */
export interface OrganizationWithDerivedFields extends Organization {
  /** Number of active team members */
  member_count: number;
  
  /** Number of projects currently in progress */
  projects_in_progress: number;
  
  /** Total number of projects */
  projects_total: number;
  
  /** Status based on active projects */
  status: 'Active Projects' | 'Stale';
}

/** Type for creating a new organization (omits auto-generated fields) */
export type CreateOrganizationDto = Omit<Organization, 'id' | 'created_at' | 'updated_at'> & {
  /** Subscription plan level */
  plan_level?: 'free' | 'pro' | 'enterprise';
  
  /** Number of users in the organization */
  user_count?: number;
  
  /** Current status of the organization */
  status?: 'active' | 'inactive' | 'suspended';
};

/** Type for updating an organization (all fields optional except auto-generated) */
export type UpdateOrganizationDto = Partial<CreateOrganizationDto>;