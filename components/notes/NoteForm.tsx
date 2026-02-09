"use client";

import { useRef, useState, useTransition } from 'react';
import { updateNoteAction } from '../../app/actions/note.action';

interface NoteFormProps {
  id: string;
  title: string;
  content?: string;
}

export function NoteForm({ id, title, content }: NoteFormProps) {
  const [localTitle, setLocalTitle] = useState(title);
  const [localContent, setLocalContent] = useState(content || '');
  const titleRef = useRef<HTMLInputElement>(null);
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const [isPending, startTransition] = useTransition();

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const form = e.target.form;
    if (form) {
      const formData = new FormData(form);
      startTransition(() => {
        updateNoteAction(formData);
      });
    }
  };

  return (
    <form
      className="notion-editor"
      autoComplete="off"
    >
      <input type="hidden" name="id" value={id} />
      <input
        ref={titleRef}
        name="title"
        value={localTitle}
        onChange={e => setLocalTitle(e.target.value)}
        onBlur={handleBlur}
        placeholder="Untitled"
        className="notion-title"
        maxLength={100}
        required
      />
      <textarea
        ref={contentRef}
        name="content"
        value={localContent}
        onChange={e => setLocalContent(e.target.value)}
        onBlur={handleBlur}
        placeholder="Start writing your note..."
        className="notion-content"
        maxLength={5000}
      />
    </form>
  );
}
