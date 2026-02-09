"use client";

import { useTransition, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { createNoteAction } from '../../../app/actions/note.action';

export default function NewNotePage() {
  const [isPending, startTransition] = useTransition();
  const { push } = useRouter();
  const hasCreatedRef = useRef(false);

  useEffect(() => {
    if (hasCreatedRef.current) return;
    hasCreatedRef.current = true;

    startTransition(async () => {
      const formData = new FormData();
      formData.append('title', 'Untitled');
      formData.append('content', '');

      const result = await createNoteAction(formData);
      if (result.note) {
        push(`/notes/${result.note._id}`);
      }
    });
  }, [push]);

  return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffffff' }}>
      <div style={{ color: '#9b9a97', fontSize: '0.95rem' }}>
        {isPending ? 'Creating new note...' : 'Redirecting...'}
      </div>
    </div>
  );
}
