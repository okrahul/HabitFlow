"use client";

import { useState, useEffect } from "react";
import { Play, Pause, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatDuration } from "@/lib/books/sessions";

interface ReadingTimerProps {
  isActive: boolean;
  startTime?: string;
  onStart: () => void;
  onStop: () => void;
}

export default function ReadingTimer({ isActive, startTime, onStart, onStop }: ReadingTimerProps) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!isActive || !startTime) {
      setElapsed(0);
      return;
    }

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const start = new Date(startTime).getTime();
      const diff = Math.floor((now - start) / 1000);
      setElapsed(diff);
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, startTime]);

  return (
    <Card className={isActive ? "border-green-500 bg-green-50" : ""}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-full ${isActive ? 'bg-green-500' : 'bg-gray-200'}`}>
              <Clock className={`h-6 w-6 ${isActive ? 'text-white' : 'text-gray-600'}`} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Reading Session</p>
              <p className="text-2xl font-bold">
                {isActive ? formatDuration(elapsed) : "Not started"}
              </p>
            </div>
          </div>

          {isActive ? (
            <Button onClick={onStop} variant="destructive" size="lg">
              <Pause className="h-5 w-5 mr-2" />
              Stop Session
            </Button>
          ) : (
            <Button onClick={onStart} size="lg" className="bg-green-600 hover:bg-green-700">
              <Play className="h-5 w-5 mr-2" />
              Start Reading
            </Button>
          )}
        </div>

        {isActive && (
          <div className="mt-4 p-3 bg-white rounded-lg border border-green-200">
            <p className="text-sm text-gray-600">
              💡 <strong>Tip:</strong> Update your current page when you stop the session to track your progress accurately!
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
