import { connectDB } from '../lib/mongodb';
import Note from '../models/note.model';

export async function createNote(data: { title: string; content?: string }) {
	await connectDB();
	const note = await Note.create(data);
	return note.toObject();
}

export async function getAllNotes() {
	await connectDB();
	return Note.find({}, 'title updatedAt').sort({ updatedAt: -1 }).lean();
}

export async function getNoteById(id: string) {
	await connectDB();
	return Note.findById(id).lean();
}

export async function updateNote(id: string, data: { title: string; content?: string }) {
	await connectDB();
	return Note.findByIdAndUpdate(id, data, { new: true }).lean();
}

export async function deleteNote(id: string) {
	await connectDB();
	return Note.findByIdAndDelete(id).lean();
}
