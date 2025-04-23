
import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { updateProfileSchema } from '../validators/user.validator';

export const updateProfile = async (req: Request, res: Response) => {
    try {
        // Validate request body
        const { success, error } = updateProfileSchema.safeParse(req.body);
        if (!success) {
            throw new Error(error?.message);
        }
       
        const userId = req.user?.id;
        const { firstName, lastName } = req.body;

        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: {
                firstName,
                lastName
            },
            select: {
                id: true,
                email: true,
                firstName: true,
                lastName: true,
                role: true,
                partOf: true
            }
        });

        res.json(updatedUser);
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
};

export const getProfile = async (req: Request, res: Response) => {
    try {
        
        const userId = req?.user?.id;

        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                email: true,
                firstName: true,
                lastName: true,
                role: true,
                partOf: true
            }
        });

        if (!user) {
            throw new Error('User not found');
        }

        res.json(user);
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
};

