import { DailyTask } from './types';

export const INITIAL_TASKS: DailyTask[] = [
  {
    id: '1',
    title: 'Morning Sniffari',
    description: '15 mins • Low intensity',
    completed: true,
    type: 'morning',
    icon: 'footprints'
  },
  {
    id: '2',
    title: 'Breakfast & Supplements',
    description: 'Add calming probiotic today',
    completed: false,
    type: 'morning',
    icon: 'utensils',
    notes: 'Add calming probiotic today'
  },
  {
    id: '3',
    title: '"Place" Command',
    description: '3 reps • High value treats',
    completed: false,
    type: 'afternoon',
    icon: 'baseball',
    isHighValue: true
  },
  {
    id: '4',
    title: 'Decompression Nap',
    description: '45 mins • Crate or bed',
    completed: false,
    type: 'afternoon',
    icon: 'bed'
  },
  {
    id: '5',
    title: 'Gentle Grooming',
    description: 'Focus on paws & ears',
    completed: false,
    type: 'evening',
    icon: 'brush'
  }
];

export const MOCK_CHART_DATA = [
  { day: 'M', mood: 40 },
  { day: 'T', mood: 60 },
  { day: 'W', mood: 45 },
  { day: 'T', mood: 75 },
  { day: 'F', mood: 55 },
  { day: 'S', mood: 85 },
  { day: 'S', mood: 88 },
];
