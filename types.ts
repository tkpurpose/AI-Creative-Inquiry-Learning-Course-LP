
import type React from 'react';

export interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface CurriculumStep {
  step: number;
  title: string;
  description:string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TargetAudienceItem {
    icon: React.ReactNode;
    title: string;
    description: string;
}

export interface Mentor {
  name: string;
  title: string;
  bio: string;
  imageUrl: string;
  imagePositionClass?: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  description: string;
  imageUrl: string;
}

export interface WorkExample {
  category: string;
  icon: React.ReactNode;
  prompt: string;
  output: {
    type: 'image' | 'text' | 'audio';
    content: string;
    description?: string;
  };
}

export interface AiPromise {
  icon: React.ReactNode;
  title: string;
  description: string;
}
