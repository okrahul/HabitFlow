"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3 } from "lucide-react";

interface WeeklyChartProps {
  data: { day: string; minutes: number }[];
}

export default function WeeklyChart({ data }: WeeklyChartProps) {
  const maxMinutes = Math.max(...data.map(d => d.minutes), 1);
  const totalMinutes = data.reduce((sum, d) => sum + d.minutes, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5" />
          This Week's Reading Time
        </CardTitle>
      </CardHeader>
      <CardContent>
        {totalMinutes === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <BarChart3 className="h-12 w-12 mx-auto mb-3 text-gray-400" />
            <p>No reading sessions this week</p>
            <p className="text-sm mt-1">Start reading to see your weekly progress!</p>
          </div>
        ) : (
          <>
            <div className="flex items-end justify-between gap-2 h-48 mb-4">
              {data.map((item, index) => {
                const heightPercent = maxMinutes > 0 ? (item.minutes / maxMinutes) * 100 : 0;
                const isToday = index === data.length - 1;
                
                return (
                  <div key={item.day} className="flex-1 flex flex-col items-center gap-2">
                    <div className="relative w-full flex items-end justify-center" style={{ height: '100%' }}>
                      {item.minutes > 0 && (
                        <div className="absolute bottom-0 w-full flex flex-col items-center">
                          <span className="text-xs font-semibold text-gray-700 mb-1">
                            {item.minutes}m
                          </span>
                          <div
                            className={`w-full rounded-t-lg transition-all ${
                              isToday ? 'bg-green-500' : 'bg-blue-500'
                            }`}
                            style={{ height: `${heightPercent}%`, minHeight: item.minutes > 0 ? '20px' : '0' }}
                          />
                        </div>
                      )}
                    </div>
                    <span className={`text-xs font-medium ${isToday ? 'text-green-600' : 'text-gray-600'}`}>
                      {item.day}
                    </span>
                  </div>
                );
              })}
            </div>
            
            <div className="pt-4 border-t">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Total this week:</span>
                <span className="font-semibold text-gray-900">
                  {totalMinutes < 60 
                    ? `${totalMinutes} minutes`
                    : `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`
                  }
                </span>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
