"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface Note {
  id: string;
  title: string;
}

interface SidebarProps {
  notes: Note[];
}

export function Sidebar({ notes }: SidebarProps) {
  const pathname = usePathname();
  const currentNoteId = pathname.includes('/notes/') 
    ? pathname.split('/notes/')[1] 
    : null;

  return (
    <aside className="notion-sidebar" style={{ display: 'flex' }}>
      <div className="notion-sidebar-header">
        <h2>Notes</h2>
        <Link
          href="/notes/new"
          className="notion-new-button"
          title="Create a new note"
        >
          +
        </Link>
      </div>
      <nav className="notion-sidebar-list">
        {notes.length === 0 ? (
          <div style={{ color: '#9b9a97', paddingLeft: '1rem', paddingRight: '1rem', paddingTop: '0.5rem', paddingBottom: '0.5rem', fontSize: '0.875rem' }}>
            No notes yet
          </div>
        ) : (
          notes.map((note) => (
            <Link
              key={note.id}
              href={`/notes/${note.id}`}
              className={`notion-sidebar-card ${currentNoteId === note.id ? 'notion-sidebar-card-active' : ''}`}
              title={note.title}
            >
              <span>{note.title}</span>
            </Link>
          ))
        )}
      </nav>
    </aside>
  );
}
