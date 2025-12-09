export interface User {
  id: string;
  documentId: string;
  firstName: string;
  lastName: string;
  score: number;
  completedLevels: number[];
  qrCode: string;
  registeredAt: string;
}

export interface Level {
  id: number;
  title: string;
  question: string;
  options: string[];
  correctAnswer: number;
  points: number;
  helpInfo: string;
}

export interface RankingEntry {
  position: number;
  name: string;
  score: number;
}
