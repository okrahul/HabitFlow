"use client";

import { Clock, BookOpen, TrendingUp, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ReadingSession, formatDuration, calculateReadingSpeed, getTotalReadingTime } from "@/lib/books/sessions";

interface ReadingStatsProps {
  sessions: ReadingSession[];
}

export default function ReadingStats({ sessions }: ReadingStatsProps) {
  const completedSessions = sessions.filter(s => !s.isActive);
  const totalTime = getTotalReadingTime(completedSessions);
  const totalPages = completedSessions.reduce((sum, s) => sum + s.pagesRead, 0);
  const avgSpeed = calculateReadingSpeed(completedSessions);
  const sessionCount = completedSessions.length;

  if (sessionCount === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Reading Statistics
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            icon={<Zap className="h-5 w-5 text-blue-600" />}
            label="Sessions"
            value={sessionCount.toString()}
            bgColor="bg-blue-50"
          />
          
          <StatCard
            icon={<Clock className="h-5 w-5 text-green-600" />}
            label="Total Time"
            value={formatDuration(totalTime)}
            bgColor="bg-green-50"
          />
          
          <StatCard
            icon={<BookOpen className="h-5 w-5 text-purple-600" />}
            label="Pages Read"
            value={totalPages.toString()}
            bgColor="bg-purple-50"
          />
          
          <StatCard
            icon={<TrendingUp className="h-5 w-5 text-orange-600" />}
            label="Avg Speed"
            value={avgSpeed > 0 ? `${avgSpeed.toFixed(1)} p/h` : 'N/A'}
            bgColor="bg-orange-50"
          />
        </div>
      </CardContent>
    </Card>
  );
}

function StatCard({ 
  icon, 
  label, 
  value, 
  bgColor 
}: { 
  icon: React.ReactNode; 
  label: string; 
  value: string; 
  bgColor: string;
}) {
  return (
    <div className={`p-4 rounded-lg ${bgColor}`}>
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <span className="text-xs text-gray-600">{label}</span>
      </div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}
