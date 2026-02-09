"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { deleteNoteAction } from '../../app/actions/note.action';

interface DeleteNoteButtonProps {
  noteId: string;
  noteTitle: string;
}

export function DeleteNoteButton({ noteId, noteTitle }: DeleteNoteButtonProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${noteTitle}"?`)) return;
    setIsDeleting(true);
    await deleteNoteAction(noteId);
    router.push('/');
  };

  return (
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
  );
}
