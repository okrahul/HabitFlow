// Book types
export interface GoogleBook {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    description?: string;
    pageCount?: number;
    averageRating?: number;
    imageLinks?: {
      thumbnail?: string;
      smallThumbnail?: string;
    };
    publishedDate?: string;
    publisher?: string;
  };
}

export interface Book {
  id: string;
  title: string;
  authors: string[];
  description: string;
  pageCount: number;
  rating: number;
  thumbnail: string;
  publishedDate?: string;
  publisher?: string;
}

export interface ReadingTarget {
  type: 'time' | 'pages';
  value: number;
  unit: string; // 'min', 'hr' for time; 'pages' for pages
}

export interface UserBook {
  id: string;
  userId: string;
  bookId: string;
  book: Book;
  currentPage: number;
  target: ReadingTarget;
  notes: BookNote[];
  startedAt: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BookNote {
  id: string;
  content: string;
  page?: number;
  createdAt: string;
}
