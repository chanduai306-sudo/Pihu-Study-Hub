import { Note, Tip, BlogPost } from './types';

export const NOTES: Note[] = [
  {
    id: '1',
    title: 'Algebra Fundamentals',
    subject: 'Math',
    category: 'Algebra',
    description: 'A comprehensive guide to basic algebraic expressions and equations.',
    downloadUrl: '#',
  },
  {
    id: '2',
    title: 'Organic Chemistry Basics',
    subject: 'Science',
    category: 'Chemistry',
    description: 'Introduction to carbon-based compounds and their reactions.',
    downloadUrl: '#',
  },
  {
    id: '3',
    title: 'English Grammar Guide',
    subject: 'English',
    category: 'Grammar',
    description: 'Master tenses, active/passive voice, and punctuation.',
    downloadUrl: '#',
  },
  {
    id: '4',
    title: 'World War II Summary',
    subject: 'History',
    category: 'Modern History',
    description: 'Key events, figures, and outcomes of the Second World War.',
    downloadUrl: '#',
  },
  {
    id: '5',
    title: 'Physics: Laws of Motion',
    subject: 'Science',
    category: 'Physics',
    description: 'Newton\'s three laws explained with real-world examples.',
    downloadUrl: '#',
  },
];

export const TIPS: Tip[] = [
  {
    id: '1',
    title: 'Pomodoro Technique',
    content: 'Study for 25 minutes, then take a 5-minute break. Repeat 4 times, then take a longer break.',
    icon: 'Timer',
  },
  {
    id: '2',
    title: 'Active Recall',
    content: 'Instead of re-reading, test yourself on the material to strengthen memory retrieval.',
    icon: 'Brain',
  },
  {
    id: '3',
    title: 'Spaced Repetition',
    content: 'Review information at increasing intervals (1 day, 3 days, 1 week, 1 month).',
    icon: 'Repeat',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'How to Stay Motivated During Exams',
    excerpt: 'Exam season can be stressful. Here are my top 5 tips to keep your spirits high.',
    content: 'Full content here...',
    date: 'Oct 12, 2023',
    author: 'Pihu Sharma',
    image: 'https://picsum.photos/seed/motivation/800/400',
  },
  {
    id: '2',
    title: 'My Daily Study Routine',
    excerpt: 'Ever wondered how I balance my studies and hobbies? Here is a peek into my day.',
    content: 'Full content here...',
    date: 'Oct 15, 2023',
    author: 'Pihu Sharma',
    image: 'https://picsum.photos/seed/routine/800/400',
  },
  {
    id: '3',
    title: 'Top 5 Productivity Apps for Students',
    excerpt: 'Digital tools can make your study sessions much more efficient.',
    content: 'Full content here...',
    date: 'Oct 20, 2023',
    author: 'Pihu Sharma',
    image: 'https://picsum.photos/seed/apps/800/400',
  },
];
