import Link from 'next/link';

interface NoteCardProps {
  id: string;
  title: string;
  active?: boolean;
}

export function NoteCard({ id, title, active }: NoteCardProps) {
  return (
    <Link
      href={`/notes/${id}`}
      className={`notion-sidebar-card ${active ? 'notion-sidebar-card-active' : ''}`}
      prefetch={false}
    >
      <span>{title}</span>
    </Link>
  );
}
