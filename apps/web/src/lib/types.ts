// src/lib/types.ts
export type ApplicationStatus = 'SAVED' | 'APPLIED' | 'INTERVIEW' | 'OFFER' | 'REJECTED';

export interface Application {
  id: string;
  company: string;
  role: string;
  city: string;
  status: ApplicationStatus;
  matchScore?: number; // filled by the AI matcher later (Milestone 7)
}