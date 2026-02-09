import { getNoteById } from '../../../services/note.service';
import { NoteForm } from '../../../components/notes/NoteForm';
import { DeleteNoteButton } from '../../../components/notes/DeleteNoteButton';
import { notFound } from 'next/navigation';

export default async function NotePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const note = await getNoteById(id);
  if (!note) return notFound();

  // Fully serialize to ensure plain objects for Client Component
  const plainNote = JSON.parse(JSON.stringify({
    id: note._id?.toString() || '',
    title: note.title || '',
    content: note.content || '',
    updatedAt: new Date(note.updatedAt).toLocaleString(),
  }));

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#ffffff', paddingTop: '1rem' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <NoteForm id={plainNote.id} title={plainNote.title} content={plainNote.content} /> 
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #e0e0e0', padding: '1rem 2rem' }}>
        <div className="notion-muted">
          Last updated {plainNote.updatedAt}
        </div>
        <DeleteNoteButton noteId={plainNote.id} noteTitle={plainNote.title} />
      </div>
    </div>
  );
}
