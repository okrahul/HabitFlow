import { GoogleBook, Book } from './types';

const GOOGLE_BOOKS_API = 'https://www.googleapis.com/books/v1/volumes';

export async function searchBooks(query: string): Promise<Book[]> {
  if (!query.trim()) return [];

  try {
    const response = await fetch(
      `${GOOGLE_BOOKS_API}?q=${encodeURIComponent(query)}&maxResults=20`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch books');
    }

    const data = await response.json();
    
    if (!data.items) return [];

    return data.items.map((item: GoogleBook) => transformGoogleBook(item));
  } catch (error) {
    console.error('Error searching books:', error);
    return [];
  }
}

export async function getBookById(bookId: string): Promise<Book | null> {
  try {
    const response = await fetch(`${GOOGLE_BOOKS_API}/${bookId}`);

    if (!response.ok) {
      throw new Error('Failed to fetch book');
    }

    const data: GoogleBook = await response.json();
    return transformGoogleBook(data);
  } catch (error) {
    console.error('Error fetching book:', error);
    return null;
  }
}

function transformGoogleBook(googleBook: GoogleBook): Book {
  const { volumeInfo } = googleBook;
  
  return {
    id: googleBook.id,
    title: volumeInfo.title || 'Unknown Title',
    authors: volumeInfo.authors || ['Unknown Author'],
    description: volumeInfo.description || 'No description available',
    pageCount: volumeInfo.pageCount || 0,
    rating: volumeInfo.averageRating || 0,
    thumbnail: volumeInfo.imageLinks?.thumbnail?.replace('http:', 'https:') || 
               volumeInfo.imageLinks?.smallThumbnail?.replace('http:', 'https:') || 
               '/placeholder-book.png',
    publishedDate: volumeInfo.publishedDate,
    publisher: volumeInfo.publisher,
  };
}
