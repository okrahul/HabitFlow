"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Plus, BookOpen, Target, TrendingUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { searchBooks } from "@/lib/books/search";
import { getUserBooks, getOverallProgress } from "@/lib/books/storage";
import { Book, UserBook } from "@/lib/books/types";
import { Skeleton } from "@/components/ui/skeleton";

export default function BooksPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Book[]>([]);
  const [userBooks, setUserBooks] = useState<UserBook[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    loadUserBooks();
  }, []);

  const loadUserBooks = () => {
    const books = getUserBooks();
    setUserBooks(books);
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    const results = await searchBooks(searchQuery);
    setSearchResults(results);
    setIsSearching(false);
    setShowSearch(true);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const progress = getOverallProgress();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Books</h1>
        <p className="text-gray-600">Track your reading progress and learning</p>
      </div>

      {/* Overall Progress */}
      {userBooks.length > 0 && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Overall Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-500">Total Books</p>
                <p className="text-2xl font-bold">{progress.totalBooks}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Completed</p>
                <p className="text-2xl font-bold text-green-600">{progress.completedBooks}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">In Progress</p>
                <p className="text-2xl font-bold text-blue-600">{progress.inProgressBooks}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Pages Read</p>
                <p className="text-2xl font-bold">{progress.pagesRead} / {progress.totalPages}</p>
              </div>
            </div>
            <div>
              <div className="mb-1 flex justify-between text-sm">
                <span className="text-gray-600">Average Progress</span>
                <span className="font-semibold">{progress.averageProgress.toFixed(1)}%</span>
              </div>
              <Progress value={progress.averageProgress} className="h-3" />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Search Section */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search books by title, author, or ISBN..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
              />
            </div>
            <Button onClick={handleSearch} disabled={isSearching}>
              {isSearching ? "Searching..." : "Search"}
            </Button>
          </div>

          {/* Search Results */}
          {showSearch && (
            <div className="mt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">
                  Search Results ({searchResults.length})
                </h3>
                <Button variant="ghost" size="sm" onClick={() => setShowSearch(false)}>
                  Close
                </Button>
              </div>
              
              {isSearching ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[1, 2, 3].map((i) => (
                    <Card key={i}>
                      <CardContent className="p-4">
                        <Skeleton className="h-48 w-full mb-4" />
                        <Skeleton className="h-4 w-3/4 mb-2" />
                        <Skeleton className="h-4 w-1/2" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : searchResults.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No books found. Try a different search.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[600px] overflow-y-auto">
                  {searchResults.map((book) => (
                    <SearchBookCard key={book.id} book={book} onAdd={loadUserBooks} />
                  ))}
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* My Books List */}
      <div>
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <BookOpen className="h-5 w-5" />
          My Reading List
        </h2>
        
        {userBooks.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">No books in your library yet</p>
              <p className="text-sm text-gray-500">Search and add books to start tracking your reading progress</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {userBooks.map((userBook) => (
              <UserBookCard key={userBook.id} userBook={userBook} onUpdate={loadUserBooks} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SearchBookCard({ book, onAdd }: { book: Book; onAdd: () => void }) {
  return (
    <Card className="hover:shadow-md transition">
      <CardContent className="p-4">
        <Link href={`/books/${book.id}`}>
          <div className="relative h-48 w-full mb-3 overflow-hidden rounded">
            <Image
              src={book.thumbnail}
              alt={book.title}
              fill
              className="object-cover"
            />
          </div>
          <h3 className="font-semibold text-sm mb-1 line-clamp-2">{book.title}</h3>
          <p className="text-xs text-gray-600 mb-2">{book.authors.join(", ")}</p>
          <div className="flex items-center gap-3 text-xs text-gray-500">
            {book.rating > 0 && <span>⭐ {book.rating.toFixed(1)}</span>}
            {book.pageCount > 0 && <span>📖 {book.pageCount} pages</span>}
          </div>
        </Link>
      </CardContent>
    </Card>
  );
}

function UserBookCard({ userBook, onUpdate }: { userBook: UserBook; onUpdate: () => void }) {
  const progressPercent = userBook.book.pageCount > 0 
    ? (userBook.currentPage / userBook.book.pageCount) * 100 
    : 0;

  return (
    <Link href={`/books/${userBook.bookId}?userBookId=${userBook.id}`}>
      <Card className="cursor-pointer hover:shadow-md transition">
        <CardContent className="flex gap-4 p-4">
          <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded">
            <Image
              src={userBook.book.thumbnail}
              alt={userBook.book.title}
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {userBook.book.title}
              </h3>
              <p className="text-sm text-gray-600 mb-2">
                {userBook.book.authors.join(", ")}
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                {userBook.book.rating > 0 && <span>⭐ {userBook.book.rating.toFixed(1)}</span>}
                <span>📖 {userBook.book.pageCount} pages</span>
                <span className="flex items-center gap-1">
                  <Target className="h-3 w-3" />
                  {userBook.target.value} {userBook.target.unit}/{userBook.target.type === 'time' ? 'day' : 'daily'}
                </span>
              </div>
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs text-gray-500">
                <span>Progress: {userBook.currentPage} / {userBook.book.pageCount} pages</span>
                <span className="font-semibold">{progressPercent.toFixed(0)}%</span>
              </div>
              <Progress value={progressPercent} />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
