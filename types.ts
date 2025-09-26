import React from 'react';

// Fix: Added global type declaration for 'ion-icon'. This ensures TypeScript recognizes the custom element project-wide because this types file is widely imported.
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'ion-icon': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & { name: string; size?: string; }, HTMLElement>;
    }
  }
}

export enum UserRole {
  VOLUNTEER = 'volunteer',
  ORGANIZATION = 'organization',
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  // Volunteer specific
  skills?: string[];
  interests?: string[];
  availability?: string;
  points?: number;
  // Organization specific
  description?: string;
  website?: string;
  address?: string;
}

export interface Applicant {
  volunteerId: string;
  status: 'applied' | 'completed';
}

export interface Opportunity {
  id:string;
  organizationId: string;
  organizationName: string;
  title: string;
  description: string;
  date: string;
  location: string;
  requiredSkills: string[];
  category: string;
  points: number;
  applicants: Applicant[]; // array of Applicant objects
}

export interface BlogPost {
    id: string;
    authorId: string;
    authorName: string;
    title: string;
    content: string;
    createdAt: string;
}