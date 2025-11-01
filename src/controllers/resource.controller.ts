import type { Request, Response } from 'express';
import { Resource } from '../models/index.js';

export const getResources = async (req: Request, res: Response) => {
    try {
        const resources = await Resource.findAll();
        res.status(200).json(resources);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const createResource = async (req: Request, res: Response) => {
    try {
        const { name, description } = req.body;
        const newResource = await Resource.create({ name, description });
        res.status(201).json(newResource);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
};
export default { getResources, createResource };