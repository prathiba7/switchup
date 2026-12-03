// src/lib/sample-data.ts
import type { Application } from './types';

// Temporary data until the API serves real applications (Milestone 3).
export const sampleApplications: Application[] = [
  { id: '1', company: 'Zalando', role: 'Full-Stack Engineer', city: 'Berlin', status: 'SAVED' },
  { id: '2', company: 'Personio', role: 'Software Engineer', city: 'Munich', status: 'APPLIED', matchScore: 78 },
  { id: '3', company: 'N26', role: 'Frontend Engineer', city: 'Berlin', status: 'APPLIED', matchScore: 71 },
  { id: '4', company: 'Intercom', role: 'Product Engineer', city: 'Dublin', status: 'INTERVIEW', matchScore: 84 },
  { id: '5', company: 'Stripe', role: 'Software Engineer', city: 'Dublin', status: 'REJECTED', matchScore: 62 },
   { id: '6', company: 'Clera', role: 'Software Engineer', city: 'Frankfrut', status: 'OFFER', matchScore: 92 },
];