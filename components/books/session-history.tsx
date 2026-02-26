"use client";

import { Clock, BookOpen, Trash2, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ReadingSession, formatDuration } from "@/lib/books/sessions";

interface SessionHistoryProps {
  sessions: ReadingSession[];
  onDeleteSession: (sessionId: string) => void;
}

export default function SessionHistory({ sessions, onDeleteSession }: SessionHistoryProps) {
  const completedSessions = sessions.filter(s => !s.isActive).sort((a, b) => 
    new Date(b.startTime).getTime() - new Date(a.startTime).getTime()
  );

  if (completedSessions.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Reading History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-500">
            <Clock className="h-12 w-12 mx-auto mb-3 text-gray-400" />
            <p>No reading sessions yet</p>
            <p className="text-sm mt-1">Start a reading session to track your progress!</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Reading History ({completedSessions.length} sessions)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {completedSessions.map((session) => (
            <SessionCard 
              key={session.id} 
              session={session} 
              onDelete={() => onDeleteSession(session.id)}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function SessionCard({ session, onDelete }: { session: ReadingSession; onDelete: () => void }) {
  const date = new Date(session.startTime);
  const dateStr = date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    year: date.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined
  });
  const timeStr = date.toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true 
  });

  const readingSpeed = session.duration > 0 && session.pagesRead > 0
    ? (session.pagesRead / (session.duration / 3600)).toFixed(1)
    : '0';

  return (
    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border hover:border-gray-300 transition">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-semibold text-gray-900">{dateStr}</span>
          <span className="text-xs text-gray-500">{timeStr}</span>
        </div>
        
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{formatDuration(session.duration)}</span>
          </div>
          
          <div className="flex items-center gap-1">
            <BookOpen className="h-3 w-3" />
            <span>{session.pagesRead} pages</span>
          </div>
          
          {session.pagesRead > 0 && (
            <div className="flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              <span>{readingSpeed} pages/hr</span>
            </div>
          )}
        </div>
        
        {session.startPage !== session.endPage && (
          <p className="text-xs text-gray-500 mt-1">
            Pages {session.startPage} → {session.endPage}
          </p>
        )}
      </div>

      <Button
        variant="ghost"
        size="sm"
        onClick={onDelete}
        className="text-gray-400 hover:text-red-600"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
