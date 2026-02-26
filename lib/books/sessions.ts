// Reading session management

export interface ReadingSession {
  id: string;
  userBookId: string;
  startTime: string;
  endTime?: string;
  duration: number; // in seconds
  startPage: number;
  endPage: number;
  pagesRead: number;
  isActive: boolean;
  createdAt: string;
}

const SESSIONS_KEY = 'mindlodger_reading_sessions';

export function getSessionsForBook(userBookId: string): ReadingSession[] {
  if (typeof window === 'undefined') return [];
  
  const stored = localStorage.getItem(SESSIONS_KEY);
  const allSessions: ReadingSession[] = stored ? JSON.parse(stored) : [];
  
  return allSessions.filter(s => s.userBookId === userBookId);
}

export function getAllSessions(): ReadingSession[] {
  if (typeof window === 'undefined') return [];
  
  const stored = localStorage.getItem(SESSIONS_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function startSession(userBookId: string, currentPage: number): ReadingSession {
  const allSessions = getAllSessions();
  
  // End any active sessions for this book
  allSessions.forEach(session => {
    if (session.userBookId === userBookId && session.isActive) {
      session.isActive = false;
      session.endTime = new Date().toISOString();
      session.endPage = currentPage;
      session.pagesRead = Math.max(0, session.endPage - session.startPage);
      session.duration = Math.floor((new Date(session.endTime).getTime() - new Date(session.startTime).getTime()) / 1000);
    }
  });
  
  const newSession: ReadingSession = {
    id: `session_${Date.now()}`,
    userBookId,
    startTime: new Date().toISOString(),
    duration: 0,
    startPage: currentPage,
    endPage: currentPage,
    pagesRead: 0,
    isActive: true,
    createdAt: new Date().toISOString(),
  };
  
  allSessions.push(newSession);
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(allSessions));
  
  return newSession;
}

export function endSession(sessionId: string, endPage: number): ReadingSession | null {
  const allSessions = getAllSessions();
  const session = allSessions.find(s => s.id === sessionId);
  
  if (!session) return null;
  
  session.isActive = false;
  session.endTime = new Date().toISOString();
  session.endPage = endPage;
  session.pagesRead = Math.max(0, endPage - session.startPage);
  session.duration = Math.floor((new Date(session.endTime).getTime() - new Date(session.startTime).getTime()) / 1000);
  
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(allSessions));
  
  return session;
}

export function getActiveSession(userBookId: string): ReadingSession | null {
  const sessions = getSessionsForBook(userBookId);
  return sessions.find(s => s.isActive) || null;
}

export function deleteSession(sessionId: string): boolean {
  const allSessions = getAllSessions();
  const filtered = allSessions.filter(s => s.id !== sessionId);
  
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(filtered));
  return true;
}

export function calculateReadingSpeed(sessions: ReadingSession[]): number {
  const completedSessions = sessions.filter(s => !s.isActive && s.duration > 0 && s.pagesRead > 0);
  
  if (completedSessions.length === 0) return 0;
  
  const totalPages = completedSessions.reduce((sum, s) => sum + s.pagesRead, 0);
  const totalHours = completedSessions.reduce((sum, s) => sum + s.duration, 0) / 3600;
  
  return totalHours > 0 ? totalPages / totalHours : 0;
}

export function getTotalReadingTime(sessions: ReadingSession[]): number {
  return sessions.reduce((sum, s) => sum + s.duration, 0);
}

export function getWeeklyReadingData(): { day: string; minutes: number }[] {
  const allSessions = getAllSessions();
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  
  const weekSessions = allSessions.filter(s => {
    const sessionDate = new Date(s.startTime);
    return sessionDate >= weekAgo && sessionDate <= now;
  });
  
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const weekData: { day: string; minutes: number }[] = [];
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const dayName = days[date.getDay()];
    const dayStart = new Date(date.setHours(0, 0, 0, 0));
    const dayEnd = new Date(date.setHours(23, 59, 59, 999));
    
    const daySessions = weekSessions.filter(s => {
      const sessionDate = new Date(s.startTime);
      return sessionDate >= dayStart && sessionDate <= dayEnd;
    });
    
    const totalMinutes = Math.round(daySessions.reduce((sum, s) => sum + s.duration, 0) / 60);
    
    weekData.push({ day: dayName, minutes: totalMinutes });
  }
  
  return weekData;
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  
  if (minutes < 60) {
    return remainingSeconds > 0 ? `${minutes}m ${remainingSeconds}s` : `${minutes}m`;
  }
  
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  
  return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
}
