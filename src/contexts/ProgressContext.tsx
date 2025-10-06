import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedAt?: Date;
}

interface LessonProgress {
  lessonId: string;
  completed: boolean;
  score: number;
  stars: number;
  completedAt?: Date;
}

interface ProgressData {
  badges: Badge[];
  lessons: LessonProgress[];
  totalStars: number;
  level: number;
}

interface ProgressContextType {
  progress: ProgressData;
  addBadge: (badgeId: string) => void;
  updateLesson: (lessonId: string, score: number, stars: number) => void;
  getTotalStars: () => number;
  getCompletedLessons: () => number;
  getBadgeCount: () => number;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

const initialBadges: Badge[] = [
  { id: 'first-lesson', name: 'First Steps', description: 'Complete your first lesson!', icon: '🌟', earned: false },
  { id: 'phonics-master', name: 'Phonics Star', description: 'Complete 5 phonics lessons', icon: '📚', earned: false },
  { id: 'math-genius', name: 'Math Genius', description: 'Perfect score on 3 math quizzes', icon: '🧮', earned: false },
  { id: 'story-lover', name: 'Story Lover', description: 'Listen to 5 complete stories', icon: '📖', earned: false },
  { id: 'game-master', name: 'Game Master', description: 'Win 10 interactive games', icon: '🎮', earned: false },
  { id: 'star-collector', name: 'Star Collector', description: 'Collect 50 stars total', icon: '⭐', earned: false },
];

export default function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressData>({
    badges: initialBadges,
    lessons: [],
    totalStars: 0,
    level: 1
  });

  useEffect(() => {
    const savedProgress = localStorage.getItem('earlyLearningProgress');
    if (savedProgress) {
      const parsed = JSON.parse(savedProgress);
      setProgress({
        ...parsed,
        badges: initialBadges.map(badge => ({
          ...badge,
          earned: parsed.badges?.find((b: Badge) => b.id === badge.id)?.earned || false,
          earnedAt: parsed.badges?.find((b: Badge) => b.id === badge.id)?.earnedAt
        }))
      });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('earlyLearningProgress', JSON.stringify(progress));
  }, [progress]);

  const addBadge = (badgeId: string) => {
    setProgress(prev => ({
      ...prev,
      badges: prev.badges.map(badge =>
        badge.id === badgeId && !badge.earned
          ? { ...badge, earned: true, earnedAt: new Date() }
          : badge
      )
    }));
  };

  const updateLesson = (lessonId: string, score: number, stars: number) => {
    setProgress(prev => {
      const existingLesson = prev.lessons.find(l => l.lessonId === lessonId);
      const updatedLessons = existingLesson
        ? prev.lessons.map(l =>
            l.lessonId === lessonId
              ? { ...l, score: Math.max(l.score, score), stars: Math.max(l.stars, stars), completedAt: new Date() }
              : l
          )
        : [...prev.lessons, { lessonId, completed: true, score, stars, completedAt: new Date() }];

      const totalStars = updatedLessons.reduce((sum, lesson) => sum + lesson.stars, 0);
      const level = Math.floor(totalStars / 10) + 1;

      // Check for badge achievements
      const completedCount = updatedLessons.filter(l => l.completed).length;
      if (completedCount === 1) addBadge('first-lesson');
      if (totalStars >= 50) addBadge('star-collector');

      return {
        ...prev,
        lessons: updatedLessons,
        totalStars,
        level
      };
    });
  };

  const getTotalStars = () => progress.totalStars;
  const getCompletedLessons = () => progress.lessons.filter(l => l.completed).length;
  const getBadgeCount = () => progress.badges.filter(b => b.earned).length;

  return (
    <ProgressContext.Provider value={{
      progress,
      addBadge,
      updateLesson,
      getTotalStars,
      getCompletedLessons,
      getBadgeCount
    }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}