import { z } from 'zod';

export const courseSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  price: z.string().or(z.number()),
  partOf: z.enum(['educareguidance', 'educareintegratedacademy']),
});

export const videoSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(5),
  order: z.string().or(z.number()),
});
