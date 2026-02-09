import { getAllNotes } from '../../services/note.service';
import { Sidebar } from './Sidebar';

export async function AppLayout({ children }: { children: React.ReactNode }) {
  const notes = await getAllNotes();
  
  // Serialize notes to plain objects
  const plainNotes = JSON.parse(JSON.stringify(notes)).map((note: any) => ({
    id: note._id || '',
    title: note.title || '',
  }));

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#ffffff' }}>
      <Sidebar notes={plainNotes} />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {children}
      </main>
    </div>
  );
}
