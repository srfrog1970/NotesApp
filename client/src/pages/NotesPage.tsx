import React, { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { TipTapEditor } from '@/components/editor/TipTapEditor';
import { NotesList } from '@/components/notes/NotesList';
import { Button, Input, Spinner } from '@/components/ui';
import {
  useNotes,
  useCreateNote,
  useUpdateNote,
  useDeleteNote,
  usePinNote,
} from '@/hooks/useNotes';
import { Note } from '@/types/note';

export const NotesPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const { data, isLoading } = useNotes({ search: searchQuery });
  const createNoteMutation = useCreateNote();
  const updateNoteMutation = useUpdateNote();
  const deleteNoteMutation = useDeleteNote();
  const pinNoteMutation = usePinNote();

  useEffect(() => {
    if (selectedNote) {
      setNoteTitle(selectedNote.title || '');
      setNoteContent(selectedNote.content || '');
      setHasUnsavedChanges(false);
    }
  }, [selectedNote]);

  const handleSelectNote = (note: Note) => {
    if (hasUnsavedChanges) {
      if (!confirm('You have unsaved changes. Do you want to discard them?')) {
        return;
      }
    }
    setSelectedNote(note);
  };

  const handleNewNote = () => {
    if (hasUnsavedChanges) {
      if (!confirm('You have unsaved changes. Do you want to discard them?')) {
        return;
      }
    }
    setSelectedNote(null);
    setNoteTitle('');
    setNoteContent('<p></p>');
    setHasUnsavedChanges(false);
  };

  const handleSaveNote = async () => {
    if (selectedNote) {
      // Update existing note
      await updateNoteMutation.mutateAsync({
        id: selectedNote.id,
        data: {
          title: noteTitle || undefined,
          content: noteContent,
        },
      });
      setHasUnsavedChanges(false);
    } else {
      // Create new note
      const newNote = await createNoteMutation.mutateAsync({
        title: noteTitle || undefined,
        content: noteContent,
      });
      setSelectedNote(newNote);
      setHasUnsavedChanges(false);
    }
  };

  const handleDeleteNote = (id: string) => {
    deleteNoteMutation.mutate(id);
    if (selectedNote?.id === id) {
      setSelectedNote(null);
      setNoteTitle('');
      setNoteContent('');
    }
  };

  const handlePinNote = (id: string, pinned: boolean) => {
    pinNoteMutation.mutate({ id, pinned });
  };

  const handleContentChange = (content: string) => {
    setNoteContent(content);
    setHasUnsavedChanges(true);
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNoteTitle(e.target.value);
    setHasUnsavedChanges(true);
  };

  const isSaving =
    createNoteMutation.isPending || updateNoteMutation.isPending;

  return (
    <AppLayout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-180px)]">
        {/* Notes List Sidebar */}
        <div className="lg:col-span-1 overflow-y-auto">
          <div className="mb-4 space-y-3">
            <Input
              type="search"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button onClick={handleNewNote} className="w-full">
              + New Note
            </Button>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-8">
              <Spinner size="lg" />
            </div>
          ) : (
            <NotesList
              notes={data?.notes || []}
              selectedNoteId={selectedNote?.id}
              onSelectNote={handleSelectNote}
              onPinNote={handlePinNote}
              onDeleteNote={handleDeleteNote}
            />
          )}
        </div>

        {/* Editor Panel */}
        <div className="lg:col-span-2 flex flex-col">
          {selectedNote || noteContent ? (
            <div className="space-y-4 flex-1 flex flex-col">
              <div className="flex items-center justify-between">
                <Input
                  type="text"
                  placeholder="Note title (optional)"
                  value={noteTitle}
                  onChange={handleTitleChange}
                  className="text-2xl font-bold border-0 focus:ring-0 p-0"
                />
                <div className="flex gap-2">
                  {hasUnsavedChanges && (
                    <span className="text-sm text-gray-500 self-center">
                      Unsaved changes
                    </span>
                  )}
                  <Button
                    onClick={handleSaveNote}
                    loading={isSaving}
                    disabled={!hasUnsavedChanges}
                  >
                    Save
                  </Button>
                </div>
              </div>
              <div className="flex-1">
                <TipTapEditor
                  content={noteContent}
                  onChange={handleContentChange}
                  placeholder="Start writing your note..."
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">
              <div className="text-center">
                <p className="text-xl mb-4">No note selected</p>
                <p className="text-sm">
                  Select a note from the list or create a new one
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};
