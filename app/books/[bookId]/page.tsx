"use client";

import { useState, useEffect } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, Target, Clock, BookOpen, Plus, Trash2, Save } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { getBookById } from "@/lib/books/search";
import { 
  getUserBooks, 
  saveUserBook, 
  updateProgress, 
  addNote, 
  deleteNote,
  updateUserBook 
} from "@/lib/books/storage";
import { Book, UserBook, ReadingTarget } from "@/lib/books/types";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDescription } from "@/lib/books/utils";
import ReadingTimer from "@/components/books/reading-timer";
import SessionHistory from "@/components/books/session-history";
import ReadingStats from "@/components/books/reading-stats";
import WeeklyChart from "@/components/books/weekly-chart";
import { 
  startSession, 
  endSession, 
  getActiveSession, 
  getSessionsForBook,
  deleteSession,
  getWeeklyReadingData,
  ReadingSession
} from "@/lib/books/sessions";

export default function BookDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const bookId = params.bookId as string;
  const userBookId = searchParams.get('userBookId');

  const [book, setBook] = useState<Book | null>(null);
  const [userBook, setUserBook] = useState<UserBook | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Reading sessions
  const [sessions, setSessions] = useState<ReadingSession[]>([]);
  const [activeSession, setActiveSession] = useState<ReadingSession | null>(null);
  const [weeklyData, setWeeklyData] = useState<{ day: string; minutes: number }[]>([]);
  
  // Target setting
  const [showTargetForm, setShowTargetForm] = useState(false);
  const [targetType, setTargetType] = useState<'time' | 'pages'>('pages');
  const [targetValue, setTargetValue] = useState('10');
  const [targetUnit, setTargetUnit] = useState('pages');

  // Progress update
  const [currentPage, setCurrentPage] = useState(0);

  // Notes
  const [noteContent, setNoteContent] = useState('');
  const [notePage, setNotePage] = useState('');

  useEffect(() => {
    loadBook();
  }, [bookId, userBookId]);

  useEffect(() => {
    if (userBook) {
      loadSessions();
    }
  }, [userBook]);

  const loadSessions = () => {
    if (!userBook) return;
    
    const bookSessions = getSessionsForBook(userBook.id);
    setSessions(bookSessions);
    
    const active = getActiveSession(userBook.id);
    setActiveSession(active);
    
    const weekly = getWeeklyReadingData();
    setWeeklyData(weekly);
  };

  const loadBook = async () => {
    setLoading(true);
    
    // Check if user already has this book
    if (userBookId) {
      const userBooks = getUserBooks();
      const found = userBooks.find(ub => ub.id === userBookId);
      if (found) {
        setUserBook(found);
        setBook(found.book);
        setCurrentPage(found.currentPage);
        setLoading(false);
        return;
      }
    }

    // Fetch book from Google Books API
    const fetchedBook = await getBookById(bookId);
    if (fetchedBook) {
      setBook(fetchedBook);
      
      // Check if user has this book
      const userBooks = getUserBooks();
      const found = userBooks.find(ub => ub.bookId === bookId);
      if (found) {
        setUserBook(found);
        setCurrentPage(found.currentPage);
      }
    }
    
    setLoading(false);
  };

  const handleAddToLibrary = () => {
    if (!book) return;
    
    const target: ReadingTarget = {
      type: targetType,
      value: parseInt(targetValue),
      unit: targetUnit,
    };

    const newUserBook = saveUserBook(book, target);
    setUserBook(newUserBook);
    setShowTargetForm(false);
    setCurrentPage(0);
  };

  const handleUpdateProgress = () => {
    if (!userBook) return;
    
    const updated = updateProgress(userBook.id, currentPage);
    if (updated) {
      setUserBook(updated);
    }
  };

  const handleStartSession = () => {
    if (!userBook) return;
    
    const session = startSession(userBook.id, currentPage);
    setActiveSession(session);
    loadSessions();
  };

  const handleStopSession = () => {
    if (!activeSession || !userBook) return;
    
    const session = endSession(activeSession.id, currentPage);
    if (session) {
      setActiveSession(null);
      loadSessions();
    }
  };

  const handleDeleteSession = (sessionId: string) => {
    deleteSession(sessionId);
    loadSessions();
  };

  const handleAddNote = () => {
    if (!userBook || !noteContent.trim()) return;
    
    const page = notePage ? parseInt(notePage) : undefined;
    const updated = addNote(userBook.id, noteContent, page);
    
    if (updated) {
      setUserBook(updated);
      setNoteContent('');
      setNotePage('');
    }
  };

  const handleDeleteNote = (noteId: string) => {
    if (!userBook) return;
    
    const updated = deleteNote(userBook.id, noteId);
    if (updated) {
      setUserBook(updated);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <Skeleton className="h-8 w-32 mb-6" />
        <div className="grid md:grid-cols-3 gap-6">
          <Skeleton className="h-96" />
          <div className="md:col-span-2 space-y-4">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-24" />
          </div>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <Button variant="ghost" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <p className="text-center text-gray-600 mt-12">Book not found</p>
      </div>
    );
  }

  const progressPercent = book.pageCount > 0 && userBook
    ? (userBook.currentPage / book.pageCount) * 100
    : 0;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Button variant="ghost" onClick={() => router.back()} className="mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Books
      </Button>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Book Cover & Info */}
        <div>
          <Card>
            <CardContent className="p-6">
              <div className="relative h-96 w-full mb-4 overflow-hidden rounded">
                <Image
                  src={book.thumbnail}
                  alt={book.title}
                  fill
                  className="object-cover"
                />
              </div>
              
              <h1 className="text-2xl font-bold mb-2">{book.title}</h1>
              <p className="text-gray-600 mb-4">{book.authors.join(", ")}</p>
              
              <div className="space-y-2 text-sm">
                {book.rating > 0 && (
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">Rating:</span>
                    <span className="font-semibold">⭐ {book.rating.toFixed(1)}</span>
                  </div>
                )}
                {book.pageCount > 0 && (
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">Pages:</span>
                    <span className="font-semibold">{book.pageCount}</span>
                  </div>
                )}
                {book.publisher && (
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">Publisher:</span>
                    <span className="font-semibold">{book.publisher}</span>
                  </div>
                )}
                {book.publishedDate && (
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">Published:</span>
                    <span className="font-semibold">{book.publishedDate}</span>
                  </div>
                )}
              </div>

              {!userBook && (
                <Button 
                  className="w-full mt-6" 
                  onClick={() => setShowTargetForm(true)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add to My Library
                </Button>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="md:col-span-2 space-y-6">
          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                {formatDescription(book.description)}
              </p>
            </CardContent>
          </Card>

          {/* Target Setting Form */}
          {showTargetForm && !userBook && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Set Your Reading Target
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Target Type</label>
                  <div className="flex gap-2">
                    <Button
                      variant={targetType === 'pages' ? 'default' : 'outline'}
                      onClick={() => {
                        setTargetType('pages');
                        setTargetUnit('pages');
                      }}
                    >
                      <BookOpen className="h-4 w-4 mr-2" />
                      Pages
                    </Button>
                    <Button
                      variant={targetType === 'time' ? 'default' : 'outline'}
                      onClick={() => {
                        setTargetType('time');
                        setTargetUnit('min');
                      }}
                    >
                      <Clock className="h-4 w-4 mr-2" />
                      Time
                    </Button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Daily Target
                  </label>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      value={targetValue}
                      onChange={(e) => setTargetValue(e.target.value)}
                      min="1"
                      className="flex-1"
                    />
                    {targetType === 'time' && (
                      <select
                        value={targetUnit}
                        onChange={(e) => setTargetUnit(e.target.value)}
                        className="px-3 py-2 border rounded-md"
                      >
                        <option value="min">Minutes</option>
                        <option value="hr">Hours</option>
                      </select>
                    )}
                    {targetType === 'pages' && (
                      <span className="px-3 py-2 border rounded-md bg-gray-50">
                        pages
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button onClick={handleAddToLibrary} className="flex-1">
                    Save & Add to Library
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setShowTargetForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Progress Tracking */}
          {userBook && (
            <>
              {/* Reading Timer */}
              <ReadingTimer
                isActive={!!activeSession}
                startTime={activeSession?.startTime}
                onStart={handleStartSession}
                onStop={handleStopSession}
              />

              {/* Reading Stats */}
              <ReadingStats sessions={sessions} />

              {/* Weekly Chart */}
              <WeeklyChart data={weeklyData} />

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    Reading Progress
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="text-gray-600">
                        Current: {userBook.currentPage} / {book.pageCount} pages
                      </span>
                      <span className="font-semibold">{progressPercent.toFixed(0)}%</span>
                    </div>
                    <Progress value={progressPercent} className="h-3" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Update Current Page
                    </label>
                    <div className="flex gap-2">
                      <Input
                        type="number"
                        value={currentPage}
                        onChange={(e) => setCurrentPage(parseInt(e.target.value) || 0)}
                        min="0"
                        max={book.pageCount}
                        className="flex-1"
                      />
                      <Button onClick={handleUpdateProgress}>
                        <Save className="h-4 w-4 mr-2" />
                        Update
                      </Button>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Target className="h-4 w-4" />
                      <span>
                        Daily Target: {userBook.target.value} {userBook.target.unit}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Notes Section */}
              <Card>
                <CardHeader>
                  <CardTitle>Learning Notes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Add Note Form */}
                  <div className="space-y-2">
                    <textarea
                      placeholder="Write your important learnings..."
                      value={noteContent}
                      onChange={(e) => setNoteContent(e.target.value)}
                      className="w-full min-h-24 px-3 py-2 border rounded-md resize-none"
                    />
                    <div className="flex gap-2">
                      <Input
                        type="number"
                        placeholder="Page (optional)"
                        value={notePage}
                        onChange={(e) => setNotePage(e.target.value)}
                        className="w-32"
                      />
                      <Button onClick={handleAddNote} disabled={!noteContent.trim()}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Note
                      </Button>
                    </div>
                  </div>

                  {/* Notes List */}
                  {userBook.notes.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">
                      No notes yet. Start adding your learnings!
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {userBook.notes.map((note) => (
                        <div
                          key={note.id}
                          className="p-3 bg-gray-50 rounded-lg border"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              {note.page && <span>Page {note.page}</span>}
                              <span>{new Date(note.createdAt).toLocaleDateString()}</span>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteNote(note.id)}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                          <p className="text-sm text-gray-700">{note.content}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Session History */}
              <SessionHistory 
                sessions={sessions} 
                onDeleteSession={handleDeleteSession}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
