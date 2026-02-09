import { z } from 'zod';

export const createNoteSchema = z.object({
  title: z.string().min(1).max(100),
  content: z.string().max(5000).optional(),
});

export const updateNoteSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).max(100),
  content: z.string().max(5000).optional(),
});
