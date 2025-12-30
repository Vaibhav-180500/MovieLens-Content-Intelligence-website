import React from 'react';

export interface NavLink {
  label: string;
  href: string;
}

export interface Metric {
  label: string;
  value: string;
  description: string;
}

export interface TechStackItem {
  name: string;
  icon: React.ElementType;
  color: string;
}

export interface InsightCardProps {
  title: string;
  value: string;
  description: string;
  accent: 'teal' | 'purple';
}