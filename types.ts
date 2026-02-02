export interface RoundRecord {
  id: string;
  timestamp: string; // ISO String
  roundName: string;
  scoreA: number;
  scoreB: number;
  note: string;
}

export interface CompetitionEvent {
  id: string;
  title: string;
  date: string; // ISO String for the event date
  teamAName?: string;
  teamBName?: string;
  status: 'active' | 'completed';
  records: RoundRecord[];
  teacherNotes?: string; // New field for pedagogical reflection
  createdAt: string;
}

export type ViewState = 'LIST' | 'CREATE' | 'DETAIL';