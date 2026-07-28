import {
  Home, Bot, Compass, Code2, HelpCircle, FileText, CalendarDays,
  Trophy, Activity, Users, FolderKanban, Settings, Youtube
} from 'lucide-react';

export const SIDEBAR_NAV_GROUPS = [
  {
    group: 'LEARN',
    items: [
      { id: 'AI Tutor', label: 'AI Tutor', icon: Bot, href: '/dashboard/ai-tutor' },
      { id: 'YouTube Transcriber', label: 'YouTube Transcriber', icon: Youtube, href: '/dashboard/youtube-transcriber' },
      { id: 'Career Guide', label: 'Career Guide', icon: Compass, href: '/dashboard/career-guide' },
      { id: 'Coding Platform', label: 'Coding Platform', icon: Code2, href: '/dashboard/coding-platform' },
      { id: 'Quizzes', label: 'Quizzes', icon: HelpCircle, href: '/dashboard/quizzes' },
      { id: 'Notes & Docs', label: 'Notes & Docs', icon: FileText, href: '/dashboard/notes' },
      { id: 'Study Planner', label: 'Study Planner', icon: CalendarDays, href: '/dashboard/study-planner' },
    ]
  },
  {
    group: 'TRACK',
    items: [
      { id: 'Leaderboard', label: 'Leaderboard', icon: Trophy, href: '/dashboard/leaderboard' },
      { id: 'Activity', label: 'Progress', icon: Activity, href: '/dashboard/activity' },
    ]
  },
  {
    group: 'MORE',
    items: [
      { id: 'Community', label: 'Community', icon: Users, href: '/dashboard/community' },
      { id: 'Settings', label: 'Settings', icon: Settings, href: '/dashboard/settings' },
    ]
  }
];
