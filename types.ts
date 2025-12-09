import React from 'react';

export interface Project {
  id: string;
  title: string;
  category: 'AI' | 'App' | 'Web';
  description: string;
  imageUrl: string;
  link?: string;
  tags: string[];
  caseStudy?: string;
  demoUrl?: string;
  repoUrl?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  avatarUrl: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}