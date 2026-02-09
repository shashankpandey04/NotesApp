"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { deleteNoteAction } from '../../app/actions/note.action';

interface NoteHeaderProps {
  noteId: string;
  noteTitle: string;
}

export function NoteHeader({ noteId, noteTitle }: NoteHeaderProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${noteTitle}"?`)) return;
    setIsDeleting(true);
    await deleteNoteAction(noteId);
    router.push('/');
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottom: '1px solid #e0e0e0',
      padding: '1rem 2rem',
      backgroundColor: '#ffffff',
      gap: '1rem',
    }}>
      <Link
        href="/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.5rem 0.75rem',
          border: '1px solid #e0e0e0',
          borderRadius: '0.25rem',
          backgroundColor: '#ffffff',
          color: '#37352f',
          fontSize: '0.875rem',
          fontWeight: 500,
          cursor: 'pointer',
          textDecoration: 'none',
          transition: 'all 0.15s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#f5f5f5';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#ffffff';
        }}
      >
        ← Back
      </Link>

      <div style={{ flex: 1, minWidth: 0 }} />

      <button
        onClick={handleDelete}
        disabled={isDeleting}
        style={{
          padding: '0.5rem 0.75rem',
          border: '1px solid #e0e0e0',
          borderRadius: '0.25rem',
          backgroundColor: '#ffffff',
          color: '#d32f2f',
          fontSize: '0.875rem',
          fontWeight: 500,
          cursor: isDeleting ? 'not-allowed' : 'pointer',
          transition: 'all 0.15s ease',
          opacity: isDeleting ? 0.6 : 1,
        }}
        onMouseEnter={(e) => {
          if (!isDeleting) {
            e.currentTarget.style.backgroundColor = '#ffebee';
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#ffffff';
        }}
      >
        {isDeleting ? 'Deleting...' : 'Delete'}
      </button>
    </div>
  );
}
