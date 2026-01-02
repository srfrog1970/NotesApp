import { api } from './api';
import {
  Note,
  NotesResponse,
  NotesQueryParams,
  CreateNoteData,
  UpdateNoteData,
} from '@/types/note';

export const notesService = {
  getNotes: async (params: NotesQueryParams = {}): Promise<NotesResponse> => {
    const { data } = await api.get<NotesResponse>('/notes', { params });
    return data;
  },

  getNote: async (id: string): Promise<Note> => {
    const { data } = await api.get<{ note: Note }>(`/notes/${id}`);
    return data.note;
  },

  createNote: async (noteData: CreateNoteData): Promise<Note> => {
    const { data } = await api.post<{ note: Note }>('/notes', noteData);
    return data.note;
  },

  updateNote: async (id: string, noteData: UpdateNoteData): Promise<Note> => {
    const { data } = await api.put<{ note: Note }>(`/notes/${id}`, noteData);
    return data.note;
  },

  deleteNote: async (id: string): Promise<void> => {
    await api.delete(`/notes/${id}`);
  },

  pinNote: async (id: string, pinned: boolean): Promise<Note> => {
    const { data } = await api.patch<{ note: Note }>(`/notes/${id}/pin`, { pinned });
    return data.note;
  },
};
