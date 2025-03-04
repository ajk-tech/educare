import {z} from 'zod';

export const signUpSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    firstName: z.string().min(3),
    lastName: z.string().min(3),
    role: z.enum(['USER', 'ADMIN']),
    partOf: z.enum(['educareguidance', 'educareintegratedacademy'])
})

export const signInSchema = z.object({
    email: z.string().email(),
    password: z.string(),
})