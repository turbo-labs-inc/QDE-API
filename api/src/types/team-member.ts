export interface TeamMember {
    id: string;
    email: string;
    full_name: string | null;
    role: string | null;
    avatar_url: string | null;
    phone: string | null;
    department: string | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
    is_turbo_team: boolean | null;
    velocity_points: number | null;
    total_energy_earned: number | null;
}

export interface CreateTeamMemberDto {
    email: string;
    full_name?: string;
    role?: string;
    avatar_url?: string;
    phone?: string;
    department?: string;
    is_active?: boolean;
    is_turbo_team?: boolean;
    velocity_points?: number;
    total_energy_earned?: number;
}

export interface UpdateTeamMemberDto {
    email?: string;
    full_name?: string;
    role?: string;
    avatar_url?: string;
    phone?: string;
    department?: string;
    is_active?: boolean;
    is_turbo_team?: boolean;
    velocity_points?: number;
    total_energy_earned?: number;
}