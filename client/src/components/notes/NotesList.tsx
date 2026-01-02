import React from 'react';
import { Note } from '@/types/note';
import { Card } from '@/components/ui';

interface NotesListProps {
  notes: Note[];
  selectedNoteId?: string;
  onSelectNote: (note: Note) => void;
  onPinNote: (id: string, pinned: boolean) => void;
  onDeleteNote: (id: string) => void;
}

export const NotesList: React.FC<NotesListProps> = ({
  notes,
  selectedNoteId,
  onSelectNote,
  onPinNote,
  onDeleteNote,
}) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return 'Today';
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const extractTextFromHtml = (html: string) => {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  const getPreview = (content: string) => {
    const text = extractTextFromHtml(content);
    return text.length > 100 ? text.substring(0, 100) + '...' : text;
  };

  const pinnedNotes = notes.filter((note) => note.pinned);
  const unpinnedNotes = notes.filter((note) => !note.pinned);

  const renderNoteCard = (note: Note) => (
    <Card
      key={note.id}
      className={`p-4 mb-3 cursor-pointer transition-all ${
        selectedNoteId === note.id
          ? 'border-primary-500 border-2 shadow-lg'
          : 'hover:shadow-md'
      }`}
      onClick={() => onSelectNote(note)}
    >
      <div className="flex justify-between items-start">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">
            {note.title || 'Untitled Note'}
          </h3>
          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
            {getPreview(note.content)}
          </p>
          <p className="text-xs text-gray-400 mt-2">
            {formatDate(note.updated_at)}
          </p>
        </div>
        <div className="flex gap-2 ml-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPinNote(note.id, !note.pinned);
            }}
            className="text-gray-400 hover:text-yellow-500 transition-colors"
            title={note.pinned ? 'Unpin note' : 'Pin note'}
          >
            {note.pinned ? '📌' : '📍'}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (confirm('Are you sure you want to delete this note?')) {
                onDeleteNote(note.id);
              }
            }}
            className="text-gray-400 hover:text-red-500 transition-colors"
            title="Delete note"
          >
            🗑️
          </button>
        </div>
      </div>
    </Card>
  );

  return (
    <div className="space-y-4">
      {pinnedNotes.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-gray-500 mb-2 uppercase">
            Pinned
          </h3>
          {pinnedNotes.map(renderNoteCard)}
        </div>
      )}
      {unpinnedNotes.length > 0 && (
        <div>
          {pinnedNotes.length > 0 && (
            <h3 className="text-sm font-semibold text-gray-500 mb-2 uppercase">
              All Notes
            </h3>
          )}
          {unpinnedNotes.map(renderNoteCard)}
        </div>
      )}
      {notes.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p>No notes yet. Create your first note!</p>
        </div>
      )}
    </div>
  );
};
