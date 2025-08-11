import { Request, Response } from 'express';
import { OrganizationService } from './organization.service';
import { supabaseAdmin } from '../config/supabase';

export class OrganizationController {
    static async getAll(req: Request, res: Response) {
        const organizations = await OrganizationService.getAll();
        res.json(organizations);
    }

    static async getById(req: Request, res: Response) {
        const organization = await OrganizationService.getById(req.params.id);
        res.json(organization);
    }

    static async create(req: Request, res: Response) {
        const newOrganization = await OrganizationService.create(req.body);
        res.status(201).json(newOrganization);
    }

    static async update(req: Request, res: Response) {
        const updatedOrganization = await OrganizationService.update(req.params.id, req.body);
        res.json(updatedOrganization);
    }

    static async delete(req: Request, res: Response) {
        await OrganizationService.delete(req.params.id);
        res.status(204).send();
    }

    static async uploadImage(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const imageData = req.body.image;
            
            if (!imageData) {
                return res.status(400).json({ error: 'No image data provided' });
            }

            const base64Data = imageData.replace(/^data:image\/\w+;base64,/, '');
            const buffer = Buffer.from(base64Data, 'base64');
            
            const fileExt = imageData.match(/data:image\/(\w+);/)?.[1] || 'png';
            const fileName = `${id}.${fileExt}`;
            const filePath = `organizations/${fileName}`;

            const { data: uploadData, error: uploadError } = await supabaseAdmin.storage
                .from('organization-images')
                .upload(filePath, buffer, {
                    contentType: `image/${fileExt}`,
                    upsert: true
                });

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabaseAdmin.storage
                .from('organization-images')
                .getPublicUrl(filePath);

            const updatedOrganization = await OrganizationService.update(id, { 
                image_url: publicUrl 
            });

            res.json(updatedOrganization);
        } catch (error) {
            console.error('Error uploading image:', error);
            res.status(500).json({ error: 'Failed to upload image' });
        }
    }
}
