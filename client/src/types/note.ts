export interface Note {
  id: string;
  user_id: string;
  title: string | null;
  content: string;
  pinned: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateNoteData {
  title?: string;
  content: string;
}

export interface UpdateNoteData {
  title?: string;
  content?: string;
  pinned?: boolean;
}

export interface NotesResponse {
  notes: Note[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface NotesQueryParams {
  page?: number;
  limit?: number;
  search?: string;
}
