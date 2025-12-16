import { z } from 'zod';

export const linkSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title is too long'),
  url: z.string().url('Please enter a valid URL'),
});
