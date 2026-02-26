import { UserBook, Book, ReadingTarget, BookNote } from './types';

// Local storage keys
const STORAGE_KEY = 'mindlodger_books';

export function getUserBooks(): UserBook[] {
  if (typeof window === 'undefined') return [];
  
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function saveUserBook(book: Book, target: ReadingTarget): UserBook {
  const userBooks = getUserBooks();
  
  const newUserBook: UserBook = {
    id: `ub_${Date.now()}`,
    userId: 'user_1', // Replace with actual user ID from auth
    bookId: book.id,
    book,
    currentPage: 0,
    target,
    notes: [],
    startedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  userBooks.push(newUserBook);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(userBooks));
  
  return newUserBook;
}

export function updateUserBook(id: string, updates: Partial<UserBook>): UserBook | null {
  const userBooks = getUserBooks();
  const index = userBooks.findIndex(ub => ub.id === id);
  
  if (index === -1) return null;

  userBooks[index] = {
    ...userBooks[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(userBooks));
  return userBooks[index];
}

export function updateProgress(id: string, currentPage: number): UserBook | null {
  return updateUserBook(id, { currentPage });
}

export function addNote(id: string, content: string, page?: number): UserBook | null {
  const userBooks = getUserBooks();
  const userBook = userBooks.find(ub => ub.id === id);
  
  if (!userBook) return null;

  const newNote: BookNote = {
    id: `note_${Date.now()}`,
    content,
    page,
    createdAt: new Date().toISOString(),
  };

  userBook.notes.push(newNote);
  return updateUserBook(id, { notes: userBook.notes });
}

export function deleteNote(bookId: string, noteId: string): UserBook | null {
  const userBooks = getUserBooks();
  const userBook = userBooks.find(ub => ub.id === bookId);
  
  if (!userBook) return null;

  userBook.notes = userBook.notes.filter(note => note.id !== noteId);
  return updateUserBook(bookId, { notes: userBook.notes });
}

export function deleteUserBook(id: string): boolean {
  const userBooks = getUserBooks();
  const filtered = userBooks.filter(ub => ub.id !== id);
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return true;
}

export function getOverallProgress(): {
  totalBooks: number;
  completedBooks: number;
  inProgressBooks: number;
  totalPages: number;
  pagesRead: number;
  averageProgress: number;
} {
  const userBooks = getUserBooks();
  
  const totalBooks = userBooks.length;
  const completedBooks = userBooks.filter(ub => ub.currentPage >= ub.book.pageCount).length;
  const inProgressBooks = totalBooks - completedBooks;
  
  const totalPages = userBooks.reduce((sum, ub) => sum + ub.book.pageCount, 0);
  const pagesRead = userBooks.reduce((sum, ub) => sum + ub.currentPage, 0);
  
  const averageProgress = totalBooks > 0 ? (pagesRead / totalPages) * 100 : 0;

  return {
    totalBooks,
    completedBooks,
    inProgressBooks,
    totalPages,
    pagesRead,
    averageProgress,
  };
}
