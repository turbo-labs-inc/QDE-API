import { supabaseAdmin } from '../config/supabase';
import { applyOrgProjectFilters, cleanFilteredData } from './reporting-filters';

/**
 * Consolidated Reporting Service
 * Provides CRUD operations for all reporting-related tables
 */
export class ReportingService {
    
    // ========================================
    // ARTIFACTS
    // ========================================
    
    static async getArtifacts(organizationId?: string, projectId?: string) {
        let query = supabaseAdmin
            .from('artifacts')
            .select('*')
            .order('created_at', { ascending: false });
        
        query = applyOrgProjectFilters(query, 'artifacts', organizationId, projectId);
        
        const { data, error } = await query;
        if (error) throw error;
        
        return cleanFilteredData(data || [], 'artifacts');
    }

    static async getArtifactById(id: string) {
        const { data, error } = await supabaseAdmin
            .from('artifacts')
            .select('*')
            .eq('id', id)
            .single();
        
        if (error) throw error;
        return data;
    }

    static async createArtifact(data: any) {
        const { data: newArtifact, error } = await supabaseAdmin
            .from('artifacts')
            .insert(data)
            .select()
            .single();
        
        if (error) throw error;
        return newArtifact;
    }

    static async updateArtifact(id: string, data: any) {
        const { data: updatedArtifact, error } = await supabaseAdmin
            .from('artifacts')
            .update(data)
            .eq('id', id)
            .select()
            .single();
        
        if (error) throw error;
        return updatedArtifact;
    }

    static async deleteArtifact(id: string) {
        const { error } = await supabaseAdmin
            .from('artifacts')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        return { id };
    }

    // ========================================
    // COMPONENTS
    // ========================================
    
    static async getComponents(organizationId?: string, projectId?: string) {
        let query = supabaseAdmin
            .from('components')
            .select('*')
            .order('created_at', { ascending: false });
        
        query = applyOrgProjectFilters(query, 'components', organizationId, projectId);
        
        const { data, error } = await query;
        if (error) throw error;
        
        return cleanFilteredData(data || [], 'components');
    }

    static async getComponentById(id: string) {
        const { data, error } = await supabaseAdmin
            .from('components')
            .select('*')
            .eq('id', id)
            .single();
        
        if (error) throw error;
        return data;
    }

    static async createComponent(data: any) {
        const { data: newComponent, error } = await supabaseAdmin
            .from('components')
            .insert(data)
            .select()
            .single();
        
        if (error) throw error;
        return newComponent;
    }

    static async updateComponent(id: string, data: any) {
        const { data: updatedComponent, error } = await supabaseAdmin
            .from('components')
            .update(data)
            .eq('id', id)
            .select()
            .single();
        
        if (error) throw error;
        return updatedComponent;
    }

    static async deleteComponent(id: string) {
        const { error } = await supabaseAdmin
            .from('components')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        return { id };
    }

    // ========================================
    // MODULES
    // ========================================
    
    static async getModules(organizationId?: string, projectId?: string) {
        let query = supabaseAdmin
            .from('modules')
            .select('*')
            .order('created_at', { ascending: false });
        
        query = applyOrgProjectFilters(query, 'modules', organizationId, projectId);
        
        const { data, error } = await query;
        if (error) throw error;
        
        return cleanFilteredData(data || [], 'modules');
    }

    static async getModuleById(id: string) {
        const { data, error } = await supabaseAdmin
            .from('modules')
            .select('*')
            .eq('id', id)
            .single();
        
        if (error) throw error;
        return data;
    }

    static async createModule(data: any) {
        const { data: newModule, error } = await supabaseAdmin
            .from('modules')
            .insert(data)
            .select()
            .single();
        
        if (error) throw error;
        return newModule;
    }

    static async updateModule(id: string, data: any) {
        const { data: updatedModule, error } = await supabaseAdmin
            .from('modules')
            .update(data)
            .eq('id', id)
            .select()
            .single();
        
        if (error) throw error;
        return updatedModule;
    }

    static async deleteModule(id: string) {
        const { error } = await supabaseAdmin
            .from('modules')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        return { id };
    }

    // ========================================
    // OBJECTS
    // ========================================
    
    static async getObjects(organizationId?: string, projectId?: string) {
        let query = supabaseAdmin
            .from('objects')
            .select('*')
            .order('created_at', { ascending: false });
        
        query = applyOrgProjectFilters(query, 'objects', organizationId, projectId);
        
        const { data, error } = await query;
        if (error) throw error;
        
        return cleanFilteredData(data || [], 'objects');
    }

    static async getObjectById(id: string) {
        const { data, error } = await supabaseAdmin
            .from('objects')
            .select('*')
            .eq('id', id)
            .single();
        
        if (error) throw error;
        return data;
    }

    static async createObject(data: any) {
        const { data: newObject, error } = await supabaseAdmin
            .from('objects')
            .insert(data)
            .select()
            .single();
        
        if (error) throw error;
        return newObject;
    }

    static async updateObject(id: string, data: any) {
        const { data: updatedObject, error } = await supabaseAdmin
            .from('objects')
            .update(data)
            .eq('id', id)
            .select()
            .single();
        
        if (error) throw error;
        return updatedObject;
    }

    static async deleteObject(id: string) {
        const { error } = await supabaseAdmin
            .from('objects')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        return { id };
    }

    // ========================================
    // ACTIVITY LOGS
    // ========================================
    
    static async getActivityLogs(organizationId?: string, projectId?: string) {
        let query = supabaseAdmin
            .from('energy_activity_log')
            .select('*')
            .order('changed_at', { ascending: false });
        
        query = applyOrgProjectFilters(query, 'energy_activity_log', organizationId, projectId);
        
        const { data, error } = await query;
        if (error) throw error;
        
        return cleanFilteredData(data || [], 'energy_activity_log');
    }

    static async getActivityLogById(id: string) {
        const { data, error } = await supabaseAdmin
            .from('energy_activity_log')
            .select('*')
            .eq('id', id)
            .single();
        
        if (error) throw error;
        return data;
    }

    static async createActivityLog(data: any) {
        const { data: newActivityLog, error } = await supabaseAdmin
            .from('energy_activity_log')
            .insert(data)
            .select()
            .single();
        
        if (error) throw error;
        return newActivityLog;
    }

    static async updateActivityLog(id: string, data: any) {
        const { data: updatedActivityLog, error } = await supabaseAdmin
            .from('energy_activity_log')
            .update(data)
            .eq('id', id)
            .select()
            .single();
        
        if (error) throw error;
        return updatedActivityLog;
    }

    static async deleteActivityLog(id: string) {
        const { error } = await supabaseAdmin
            .from('energy_activity_log')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        return { id };
    }

    // ========================================
    // OPEN QUESTIONS
    // ========================================
    
    static async getOpenQuestions(organizationId?: string, projectId?: string) {
        let query = supabaseAdmin
            .from('open_questions')
            .select('*')
            .order('created_at', { ascending: false });
        
        query = applyOrgProjectFilters(query, 'open_questions', organizationId, projectId);
        
        const { data, error } = await query;
        if (error) throw error;
        
        return cleanFilteredData(data || [], 'open_questions');
    }

    static async getOpenQuestionById(id: string) {
        const { data, error } = await supabaseAdmin
            .from('open_questions')
            .select('*')
            .eq('id', id)
            .single();
        
        if (error) throw error;
        return data;
    }

    static async createOpenQuestion(data: any) {
        const { data: newOpenQuestion, error } = await supabaseAdmin
            .from('open_questions')
            .insert(data)
            .select()
            .single();
        
        if (error) throw error;
        return newOpenQuestion;
    }

    static async updateOpenQuestion(id: string, data: any) {
        const { data: updatedOpenQuestion, error } = await supabaseAdmin
            .from('open_questions')
            .update(data)
            .eq('id', id)
            .select()
            .single();
        
        if (error) throw error;
        return updatedOpenQuestion;
    }

    static async deleteOpenQuestion(id: string) {
        const { error } = await supabaseAdmin
            .from('open_questions')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        return { id };
    }

    // ========================================
    // RESOURCES
    // ========================================
    
    static async getResources(organizationId?: string, projectId?: string) {
        let query = supabaseAdmin
            .from('resources')
            .select('*')
            .order('created_at', { ascending: false });
        
        query = applyOrgProjectFilters(query, 'resources', organizationId, projectId);
        
        const { data, error } = await query;
        if (error) throw error;
        
        return cleanFilteredData(data || [], 'resources');
    }

    static async getResourceById(id: string) {
        const { data, error } = await supabaseAdmin
            .from('resources')
            .select('*')
            .eq('id', id)
            .single();
        
        if (error) throw error;
        return data;
    }

    static async createResource(data: any) {
        const { data: newResource, error } = await supabaseAdmin
            .from('resources')
            .insert(data)
            .select()
            .single();
        
        if (error) throw error;
        return newResource;
    }

    static async updateResource(id: string, data: any) {
        const { data: updatedResource, error } = await supabaseAdmin
            .from('resources')
            .update(data)
            .eq('id', id)
            .select()
            .single();
        
        if (error) throw error;
        return updatedResource;
    }

    static async deleteResource(id: string) {
        const { error } = await supabaseAdmin
            .from('resources')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        return { id };
    }

    // ========================================
    // SYSTEMS
    // ========================================
    
    static async getSystems(organizationId?: string, projectId?: string) {
        let query = supabaseAdmin
            .from('systems')
            .select(`
                *,
                owner:owner_id (
                    id,
                    name,
                    image_url
                ),
                project:project_id (
                    id,
                    name,
                    readable_id
                )
            `)
            .order('created_at', { ascending: false });
        
        query = applyOrgProjectFilters(query, 'systems', organizationId, projectId);
        
        const { data, error } = await query;
        if (error) throw error;
        
        return cleanFilteredData(data || [], 'systems');
    }

    static async getSystemById(id: string) {
        const { data, error } = await supabaseAdmin
            .from('systems')
            .select(`
                *,
                owner:owner_id (
                    id,
                    name,
                    image_url
                ),
                project:project_id (
                    id,
                    name,
                    readable_id
                )
            `)
            .eq('id', id)
            .single();
        
        if (error) throw error;
        return data;
    }

    static async createSystem(data: any) {
        const { data: newSystem, error } = await supabaseAdmin
            .from('systems')
            .insert(data)
            .select()
            .single();
        
        if (error) throw error;
        return newSystem;
    }

    static async updateSystem(id: string, data: any) {
        const { data: updatedSystem, error } = await supabaseAdmin
            .from('systems')
            .update(data)
            .eq('id', id)
            .select()
            .single();
        
        if (error) throw error;
        return updatedSystem;
    }

    static async deleteSystem(id: string) {
        const { error } = await supabaseAdmin
            .from('systems')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        return { id };
    }

    // ========================================
    // UPDATES
    // ========================================
    
    static async getUpdates(organizationId?: string, projectId?: string) {
        let query = supabaseAdmin
            .from('updates')
            .select('*')
            .order('created_at', { ascending: false });
        
        query = applyOrgProjectFilters(query, 'updates', organizationId, projectId);
        
        const { data, error } = await query;
        if (error) throw error;
        
        return cleanFilteredData(data || [], 'updates');
    }

    // ========================================
    // PROJECTS
    // ========================================
    
    static async getProjects(organizationId?: string) {
        let query = supabaseAdmin
            .from('projects')
            .select(`
                *,
                organization:customer_id (
                    id,
                    name,
                    image_url
                )
            `)
            .order('created_at', { ascending: false });
        
        if (organizationId) {
            query = query.eq('customer_id', organizationId);
        }
        
        const { data, error } = await query;
        if (error) throw error;
        return data || [];
    }

    static async getProjectById(id: string) {
        const { data, error } = await supabaseAdmin
            .from('projects')
            .select('*')
            .eq('id', id)
            .single();
        
        if (error) throw error;
        return data;
    }

    static async createProject(data: any) {
        const { data: newProject, error } = await supabaseAdmin
            .from('projects')
            .insert(data)
            .select()
            .single();
        
        if (error) throw error;
        return newProject;
    }

    static async updateProject(id: string, data: any) {
        const { data: updatedProject, error } = await supabaseAdmin
            .from('projects')
            .update(data)
            .eq('id', id)
            .select()
            .single();
        
        if (error) throw error;
        return updatedProject;
    }

    static async deleteProject(id: string) {
        const { error } = await supabaseAdmin
            .from('projects')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        return { id };
    }

    // ========================================
    // ORGANIZATIONS
    // ========================================
    
    static async getOrganizations() {
        // Get organizations with related data for derived fields
        const { data: organizations, error: orgError } = await supabaseAdmin
            .from('organizations')
            .select(`
                id,
                name,
                image_url,
                created_at,
                updated_at
            `)
            .neq('name', 'Turbo Labs') // Filter out Turbo Labs
            .order('created_at', { ascending: false });
        
        if (orgError) throw orgError;
        
        if (!organizations || organizations.length === 0) {
            return [];
        }
        
        // Get all projects to calculate derived fields
        const { data: projects, error: projectsError } = await supabaseAdmin
            .from('projects')
            .select('id, customer_id, status')
            .in('customer_id', organizations.map(org => org.id));
        
        if (projectsError) throw projectsError;
        
        // Get team members count for each organization
        const { data: teamMembers, error: teamError } = await supabaseAdmin
            .from('users')
            .select('id, organization_id')
            .in('organization_id', organizations.map(org => org.id))
            .eq('is_active', true);
        
        if (teamError) throw teamError;
        
        // Calculate derived fields for each organization
        const enrichedOrganizations = organizations.map(org => {
            const orgProjects = projects?.filter(p => p.customer_id === org.id) || [];
            const orgMembers = teamMembers?.filter(m => m.organization_id === org.id) || [];
            
            const projectsInProgress = orgProjects.filter(p => 
                p.status === 'in_progress' || p.status === 'active'
            ).length;
            
            const projectsCompleted = orgProjects.filter(p => 
                p.status === 'completed' || p.status === 'done'
            ).length;
            
            const totalProjects = orgProjects.length;
            
            return {
                ...org,
                member_count: orgMembers.length,
                projects_in_progress: projectsInProgress,
                projects_total: totalProjects,
                status: projectsInProgress > 0 ? 'Active Projects' : 'Stale'
            };
        });
        
        return enrichedOrganizations;
    }

    static async getOrganizationById(id: string) {
        const { data, error } = await supabaseAdmin
            .from('organizations')
            .select('*')
            .eq('id', id)
            .single();
        
        if (error) throw error;
        return data;
    }

    static async createOrganization(data: any) {
        const { data: newOrganization, error } = await supabaseAdmin
            .from('organizations')
            .insert(data)
            .select()
            .single();
        
        if (error) throw error;
        return newOrganization;
    }

    static async updateOrganization(id: string, data: any) {
        const { data: updatedOrganization, error } = await supabaseAdmin
            .from('organizations')
            .update(data)
            .eq('id', id)
            .select()
            .single();
        
        if (error) throw error;
        return updatedOrganization;
    }

    static async deleteOrganization(id: string) {
        const { error } = await supabaseAdmin
            .from('organizations')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        return { id };
    }

    static async getUpdateById(id: string) {
        const { data, error } = await supabaseAdmin
            .from('updates')
            .select('*')
            .eq('id', id)
            .single();
        
        if (error) throw error;
        return data;
    }

    static async createUpdate(data: any) {
        const { data: newUpdate, error } = await supabaseAdmin
            .from('updates')
            .insert(data)
            .select()
            .single();
        
        if (error) throw error;
        return newUpdate;
    }

    static async updateUpdate(id: string, data: any) {
        const { data: updatedUpdate, error } = await supabaseAdmin
            .from('updates')
            .update(data)
            .eq('id', id)
            .select()
            .single();
        
        if (error) throw error;
        return updatedUpdate;
    }

    static async deleteUpdate(id: string) {
        const { error } = await supabaseAdmin
            .from('updates')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        return { id };
    }

    // ========================================
    // TEAM MEMBERS
    // ========================================
    
    static async getTeamMembers() {
        const { data: users, error } = await supabaseAdmin
            .from('users')
            .select(`
                id, 
                email, 
                full_name, 
                is_active, 
                created_at, 
                updated_at, 
                organization_id,
                organization_role,
                avatar_url,
                organization:organization_id (
                    id,
                    name,
                    image_url
                )
            `)
            .eq('is_active', true)
            .order('created_at', { ascending: false });
        
        if (error) throw error;
        
        // For now, just return users data formatted as team members
        // The team_members table might not exist yet
        const teamMembers = users?.map(user => ({
            ...user,
            avatar_url: user.avatar_url || null,
            role: user.organization_role || null,
            department: null,
            phone: null,
            is_turbo_team: false,
            velocity_points: 0,
            total_energy_earned: 0,
        })) || [];
        
        return teamMembers;
    }

    static async getTeamMemberById(id: string) {
        const { data: user, error } = await supabaseAdmin
            .from('users')
            .select(`
                id, 
                email, 
                full_name, 
                is_active, 
                created_at, 
                updated_at, 
                organization_id,
                organization_role,
                avatar_url,
                organization:organization_id (
                    id,
                    name,
                    image_url
                )
            `)
            .eq('id', id)
            .single();
        
        if (error) throw error;
        
        // For now, just return user data formatted as team member
        return {
            ...user,
            avatar_url: user.avatar_url || null,
            role: user.organization_role || null,
            department: null,
            phone: null,
            is_turbo_team: false,
            velocity_points: 0,
            total_energy_earned: 0,
        };
    }

    static async createTeamMember(data: any) {
        // Only allow creating with specific fields to avoid auth conflicts
        const allowedFields = {
            email: data.email,
            full_name: data.full_name,
            is_active: data.is_active !== undefined ? data.is_active : true,
            organization_id: data.organization_id,
            organization_role: data.organization_role
        };
        
        const { data: newTeamMember, error } = await supabaseAdmin
            .from('users')
            .insert(allowedFields)
            .select(`
                id, 
                email, 
                full_name, 
                is_active, 
                created_at, 
                updated_at, 
                organization_id,
                organization_role,
                organization:organization_id (
                    id,
                    name,
                    image_url
                )
            `)
            .single();
        
        if (error) throw error;
        return newTeamMember;
    }

    static async updateTeamMember(id: string, data: any) {
        // Update user fields
        const userFields: any = {};
        if (data.full_name !== undefined) userFields.full_name = data.full_name;
        if (data.email !== undefined) userFields.email = data.email;
        if (data.is_active !== undefined) userFields.is_active = data.is_active;
        if (data.avatar_url !== undefined) userFields.avatar_url = data.avatar_url;
        if (data.organization_role !== undefined) userFields.organization_role = data.organization_role;
        
        // Update user table
        if (Object.keys(userFields).length > 0) {
            const { error: userError } = await supabaseAdmin
                .from('users')
                .update(userFields)
                .eq('id', id);
            
            if (userError) throw userError;
        }
        
        // Return the updated team member data
        return this.getTeamMemberById(id);
    }

    static async deleteTeamMember(id: string) {
        // Instead of deleting, mark as inactive to preserve data integrity
        const { error } = await supabaseAdmin
            .from('users')
            .update({ is_active: false })
            .eq('id', id);
        
        if (error) throw error;
        return { id };
    }

    // ========================================
    // MILESTONES
    // ========================================
    
    static async getMilestones() {
        const { data: milestones, error: milestoneError } = await supabaseAdmin
            .from('milestones')
            .select(`
                id,
                project_id,
                name,
                description,
                start_date,
                target_date,
                milestone_number,
                total_energy,
                baseline_energy,
                owner_id,
                planned_start_date,
                planned_end_date,
                actual_start_date,
                actual_end_date,
                created_at,
                updated_at,
                project:project_id (
                    id,
                    name,
                    readable_id
                )
            `)
            .order('created_at', { ascending: false });
        
        if (milestoneError) throw milestoneError;
        
        if (!milestones || milestones.length === 0) {
            return [];
        }
        
        // Get all features for these milestones to calculate derived status
        const { data: features, error: featuresError } = await supabaseAdmin
            .from('features')
            .select('id, milestone_id, status')
            .in('milestone_id', milestones.map(m => m.id));
        
        if (featuresError) throw featuresError;
        
        // Calculate derived status for each milestone
        const enrichedMilestones = milestones.map(milestone => {
            const milestoneFeatures = features?.filter(f => f.milestone_id === milestone.id) || [];
            
            let derivedStatus = 'Not Started';
            
            if (milestoneFeatures.length > 0) {
                const hasCompleted = milestoneFeatures.some(f => 
                    f.status === 'Complete' || f.status === 'Completed'
                );
                const hasInProgress = milestoneFeatures.some(f => 
                    f.status === 'In Progress' || 
                    f.status === 'Ready For Approval' || 
                    f.status === 'Drafting'
                );
                const allCompleted = milestoneFeatures.every(f => 
                    f.status === 'Complete' || f.status === 'Completed'
                );
                
                if (allCompleted) {
                    derivedStatus = 'Completed';
                } else if (hasInProgress || hasCompleted) {
                    derivedStatus = 'In Progress';
                }
            }
            
            return {
                ...milestone,
                status: derivedStatus
            };
        });
        
        return enrichedMilestones;
    }

    static async getMilestoneById(id: string) {
        const { data, error } = await supabaseAdmin
            .from('milestones')
            .select('*')
            .eq('id', id)
            .single();
        
        if (error) throw error;
        return data;
    }

    static async createMilestone(data: any) {
        const { data: newMilestone, error } = await supabaseAdmin
            .from('milestones')
            .insert(data)
            .select()
            .single();
        
        if (error) throw error;
        return newMilestone;
    }

    static async updateMilestone(id: string, data: any) {
        const { data: updatedMilestone, error } = await supabaseAdmin
            .from('milestones')
            .update(data)
            .eq('id', id)
            .select()
            .single();
        
        if (error) throw error;
        return updatedMilestone;
    }

    static async deleteMilestone(id: string) {
        const { error } = await supabaseAdmin
            .from('milestones')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        return { id };
    }

    // ========================================
    // FEATURES
    // ========================================
    
    static async getFeatures() {
        const { data, error } = await supabaseAdmin
            .from('features')
            .select(`
                *,
                milestone:milestone_id (
                    id,
                    name,
                    status
                )
            `)
            .order('created_at', { ascending: false });
        
        if (error) throw error;
        return data || [];
    }

    static async getFeatureById(id: string) {
        const { data, error } = await supabaseAdmin
            .from('features')
            .select(`
                *,
                milestone:milestone_id (
                    id,
                    name,
                    status
                )
            `)
            .eq('id', id)
            .single();
        
        if (error) throw error;
        return data;
    }

    static async createFeature(data: any) {
        const { data: newFeature, error } = await supabaseAdmin
            .from('features')
            .insert(data)
            .select()
            .single();
        
        if (error) throw error;
        return newFeature;
    }

    static async updateFeature(id: string, data: any) {
        const { data: updatedFeature, error } = await supabaseAdmin
            .from('features')
            .update(data)
            .eq('id', id)
            .select()
            .single();
        
        if (error) throw error;
        return updatedFeature;
    }

    static async deleteFeature(id: string) {
        const { error } = await supabaseAdmin
            .from('features')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        return { id };
    }

    // ========================================
    // ISSUE TYPES
    // ========================================
    
    static async getIssueTypes() {
        const { data, error } = await supabaseAdmin
            .from('issue_types')
            .select('*')
            .order('name', { ascending: true });
        
        if (error) throw error;
        return data || [];
    }

    static async getIssueTypeById(id: string) {
        const { data, error } = await supabaseAdmin
            .from('issue_types')
            .select('*')
            .eq('id', id)
            .single();
        
        if (error) throw error;
        return data;
    }

    static async createIssueType(data: any) {
        const { data: newIssueType, error } = await supabaseAdmin
            .from('issue_types')
            .insert(data)
            .select()
            .single();
        
        if (error) throw error;
        return newIssueType;
    }

    static async updateIssueType(id: string, data: any) {
        const { data: updatedIssueType, error } = await supabaseAdmin
            .from('issue_types')
            .update(data)
            .eq('id', id)
            .select()
            .single();
        
        if (error) throw error;
        return updatedIssueType;
    }

    static async deleteIssueType(id: string) {
        const { error } = await supabaseAdmin
            .from('issue_types')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        return { id };
    }

    // ========================================
    // WORK ITEMS
    // ========================================
    
    static async getWorkItems(organizationId?: string, projectId?: string) {
        let query = supabaseAdmin
            .from('work_items')
            .select(`
                *,
                issue_type:issue_types(id, name, description, icon, color)
            `)
            .order('created_at', { ascending: false });
        
        if (projectId) {
            query = query.eq('project_id', projectId);
        } else if (organizationId) {
            // Join with projects to filter by organization
            query = supabaseAdmin
                .from('work_items')
                .select(`
                    work_items.*,
                    issue_type:issue_types(id, name, description, icon, color),
                    project:project_id!inner (
                        id,
                        customer_id
                    )
                `)
                .eq('project.customer_id', organizationId)
                .order('created_at', { ascending: false });
        }
        
        const { data, error } = await query;
        if (error) throw error;
        
        // Clean up the joined data if we filtered by org
        if (organizationId && !projectId && data) {
            return data.map(({ project, ...item }) => item);
        }
        
        return data || [];
    }

    static async getWorkItemById(id: string) {
        const { data, error } = await supabaseAdmin
            .from('work_items')
            .select(`
                *,
                issue_type:issue_types(id, name, description, icon, color)
            `)
            .eq('id', id)
            .single();
        
        if (error) throw error;
        return data;
    }

    static async createWorkItem(data: any) {
        const { data: newWorkItem, error } = await supabaseAdmin
            .from('work_items')
            .insert(data)
            .select()
            .single();
        
        if (error) throw error;
        return newWorkItem;
    }

    static async updateWorkItem(id: string, data: any) {
        const { data: updatedWorkItem, error } = await supabaseAdmin
            .from('work_items')
            .update(data)
            .eq('id', id)
            .select()
            .single();
        
        if (error) throw error;
        return updatedWorkItem;
    }

    static async deleteWorkItem(id: string) {
        const { error } = await supabaseAdmin
            .from('work_items')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        return { id };
    }

    // ========================================
    // XP TRANSFERS
    // ========================================
    
    static async getXpTransfers() {
        const { data, error } = await supabaseAdmin
            .from('xp_transfers')
            .select('*')
            .order('created_at', { ascending: false });
        
        if (error) throw error;
        return data || [];
    }

    static async getXpTransferById(id: string) {
        const { data, error } = await supabaseAdmin
            .from('xp_transfers')
            .select('*')
            .eq('id', id)
            .single();
        
        if (error) throw error;
        return data;
    }

    static async createXpTransfer(data: any) {
        const { data: newXpTransfer, error } = await supabaseAdmin
            .from('xp_transfers')
            .insert(data)
            .select()
            .single();
        
        if (error) throw error;
        return newXpTransfer;
    }

    static async updateXpTransfer(id: string, data: any) {
        const { data: updatedXpTransfer, error } = await supabaseAdmin
            .from('xp_transfers')
            .update(data)
            .eq('id', id)
            .select()
            .single();
        
        if (error) throw error;
        return updatedXpTransfer;
    }

    static async deleteXpTransfer(id: string) {
        const { error } = await supabaseAdmin
            .from('xp_transfers')
            .delete()
            .eq('id', id);
        
        if (error) throw error;
        return { id };
    }
}