"use server";

import { createNoteSchema, updateNoteSchema } from '../../schemas/note.schema';
import { createNote, updateNote, deleteNote } from '../../services/note.service';
import { revalidatePath } from 'next/cache';

export async function createNoteAction(formData: FormData) {
  const data = Object.fromEntries(formData.entries());
  const parsed = createNoteSchema.safeParse(data);
  if (!parsed.success) {
    return { error: parsed.error.flatten() };
  }
  const note = await createNote(parsed.data);
  revalidatePath('/');
  // Serialize the note to plain object
  const plainNote = JSON.parse(JSON.stringify({
    _id: note._id?.toString() || '',
    title: note.title || '',
    content: note.content || '',
  }));
  return { note: plainNote };
}

export async function updateNoteAction(formData: FormData) {
  const data = Object.fromEntries(formData.entries());
  const parsed = updateNoteSchema.safeParse(data);
  if (!parsed.success) {
    return { error: parsed.error.flatten() };
  }
  const note = await updateNote(parsed.data.id, parsed.data);
  revalidatePath(`/notes/${parsed.data.id}`);
  revalidatePath('/');
  // Serialize the note to plain object
  const plainNote = JSON.parse(JSON.stringify({
    _id: note._id?.toString() || '',
    title: note.title || '',
    content: note.content || '',
  }));
  return { note: plainNote };
}

export async function deleteNoteAction(id: string) {
  await deleteNote(id);
  revalidatePath('/');
  return { success: true };
}
