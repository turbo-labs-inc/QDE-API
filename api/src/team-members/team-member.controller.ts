import { Request, Response } from 'express';
import { TeamMemberService } from './team-member.service';

export class TeamMemberController {
    static async getAll(req: Request, res: Response) {
        const teamMembers = await TeamMemberService.getAll();
        res.json(teamMembers);
    }

    static async getById(req: Request, res: Response) {
        const teamMember = await TeamMemberService.getById(req.params.id);
        res.json(teamMember);
    }

    static async create(req: Request, res: Response) {
        const newTeamMember = await TeamMemberService.create(req.body);
        res.status(201).json(newTeamMember);
    }

    static async update(req: Request, res: Response) {
        const updatedTeamMember = await TeamMemberService.update(req.params.id, req.body);
        res.json(updatedTeamMember);
    }

    static async delete(req: Request, res: Response) {
        await TeamMemberService.delete(req.params.id);
        res.status(204).send();
    }
}
