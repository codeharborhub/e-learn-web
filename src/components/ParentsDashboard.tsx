import React from 'react';
import { motion } from 'framer-motion';
import { Star, Trophy, BookOpen, TrendingUp, Calendar, Target, Award } from 'lucide-react';
import { useProgress } from '../contexts/ProgressContext';

export default function ParentsDashboard() {
  const { progress, getTotalStars, getCompletedLessons, getBadgeCount } = useProgress();

  const getRecentActivity = () => {
    const recentLessons = progress.lessons
      .filter(lesson => lesson.completedAt)
      .sort((a, b) => new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime())
      .slice(0, 5);
    return recentLessons;
  };

  const getSubjectProgress = () => {
    const subjects = {
      phonics: progress.lessons.filter(l => l.lessonId.includes('phonics') || l.lessonId.includes('word-building')),
      math: progress.lessons.filter(l => l.lessonId.includes('math') || l.lessonId.includes('counting')),
      stories: progress.lessons.filter(l => l.lessonId.includes('story')),
      games: progress.lessons.filter(l => l.lessonId.includes('memory') || l.lessonId.includes('drag') || l.lessonId.includes('flashcard'))
    };

    return Object.entries(subjects).map(([subject, lessons]) => ({
      subject: subject.charAt(0).toUpperCase() + subject.slice(1),
      completed: lessons.length,
      totalStars: lessons.reduce((sum, lesson) => sum + lesson.stars, 0),
      averageScore: lessons.length > 0 ? lessons.reduce((sum, lesson) => sum + lesson.score, 0) / lessons.length : 0
    }));
  };

  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const subjectColors = {
    Phonics: 'bg-green-100 text-green-700',
    Math: 'bg-orange-100 text-orange-700',
    Stories: 'bg-purple-100 text-purple-700',
    Games: 'bg-pink-100 text-pink-700'
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Parents Dashboard 👨‍👩‍👧‍👦
          </h1>
          <p className="text-xl text-gray-600">
            Track your child's learning progress and achievements
          </p>
        </motion.div>

        {/* Overview Cards */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-yellow-100 to-yellow-200 p-6 rounded-3xl shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <Star className="w-8 h-8 text-yellow-600" />
              <span className="text-3xl font-bold text-yellow-700">{getTotalStars()}</span>
            </div>
            <h3 className="text-lg font-semibold text-yellow-800">Total Stars</h3>
            <p className="text-yellow-600">Level {progress.level}</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-green-100 to-green-200 p-6 rounded-3xl shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <BookOpen className="w-8 h-8 text-green-600" />
              <span className="text-3xl font-bold text-green-700">{getCompletedLessons()}</span>
            </div>
            <h3 className="text-lg font-semibold text-green-800">Lessons Completed</h3>
            <p className="text-green-600">Great progress!</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-purple-100 to-purple-200 p-6 rounded-3xl shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <Trophy className="w-8 h-8 text-purple-600" />
              <span className="text-3xl font-bold text-purple-700">{getBadgeCount()}</span>
            </div>
            <h3 className="text-lg font-semibold text-purple-800">Badges Earned</h3>
            <p className="text-purple-600">Amazing achievements!</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-blue-100 to-blue-200 p-6 rounded-3xl shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-8 h-8 text-blue-600" />
              <span className="text-3xl font-bold text-blue-700">
                {progress.lessons.length > 0 
                  ? Math.round(progress.lessons.reduce((sum, lesson) => sum + lesson.score, 0) / progress.lessons.length)
                  : 0}%
              </span>
            </div>
            <h3 className="text-lg font-semibold text-blue-800">Average Score</h3>
            <p className="text-blue-600">Excellent work!</p>
          </motion.div>
        </motion.section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Subject Progress */}
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-3xl p-8 shadow-lg"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <Target className="w-6 h-6 mr-2 text-gray-600" />
              Subject Progress
            </h2>

            <div className="space-y-6">
              {getSubjectProgress().map((subject, index) => (
                <motion.div
                  key={subject.subject}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className={`p-4 rounded-2xl ${subjectColors[subject.subject as keyof typeof subjectColors]}`}
                >
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-lg font-semibold">{subject.subject}</h3>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="font-bold">{subject.totalStars}</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="font-medium">Lessons Completed</div>
                      <div className="text-2xl font-bold">{subject.completed}</div>
                    </div>
                    <div>
                      <div className="font-medium">Average Score</div>
                      <div className="text-2xl font-bold">{Math.round(subject.averageScore)}%</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Recent Activity */}
          <motion.section
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-3xl p-8 shadow-lg"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <Calendar className="w-6 h-6 mr-2 text-gray-600" />
              Recent Activity
            </h2>

            <div className="space-y-4">
              {getRecentActivity().length > 0 ? (
                getRecentActivity().map((lesson, index) => (
                  <motion.div
                    key={`${lesson.lessonId}-${lesson.completedAt}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl"
                  >
                    <div>
                      <div className="font-semibold text-gray-800 capitalize">
                        {lesson.lessonId.replace(/-/g, ' ')}
                      </div>
                      <div className="text-sm text-gray-600">
                        {lesson.completedAt && formatDate(lesson.completedAt)}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <div className="text-lg font-bold text-gray-700">
                        {lesson.score}%
                      </div>
                      <div className="flex">
                        {Array.from({ length: lesson.stars }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No lessons completed yet.</p>
                  <p className="text-sm">Encourage your child to start learning!</p>
                </div>
              )}
            </div>
          </motion.section>
        </div>

        {/* Badges Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-3xl p-8"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <Award className="w-6 h-6 mr-2 text-gray-600" />
            Achievement Badges
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {progress.badges.map((badge, index) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index }}
                className={`p-4 rounded-2xl text-center transition-all duration-300 ${
                  badge.earned 
                    ? 'bg-white shadow-lg border-2 border-yellow-300' 
                    : 'bg-gray-100 opacity-50'
                }`}
              >
                <div className="text-3xl mb-2">{badge.icon}</div>
                <div className="font-semibold text-gray-800 text-sm">{badge.name}</div>
                <div className="text-xs text-gray-600 mt-1">{badge.description}</div>
                {badge.earned && badge.earnedAt && (
                  <div className="text-xs text-green-600 mt-2 font-medium">
                    Earned {formatDate(badge.earnedAt)}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Progress Chart Placeholder */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-12 bg-white rounded-3xl p-8 shadow-lg"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Learning Journey</h2>
          
          <div className="bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 p-6 rounded-2xl">
            <div className="text-center">
              <div className="text-6xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                Keep up the amazing work!
              </h3>
              <p className="text-gray-600 mb-4">
                Your child is on an incredible learning adventure. Every star earned and badge collected represents growth and achievement.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-white p-4 rounded-xl">
                  <div className="text-2xl font-bold text-blue-600">{progress.level}</div>
                  <div className="text-sm text-gray-600">Current Level</div>
                </div>
                <div className="bg-white p-4 rounded-xl">
                  <div className="text-2xl font-bold text-green-600">{getTotalStars()}</div>
                  <div className="text-sm text-gray-600">Stars Collected</div>
                </div>
                <div className="bg-white p-4 rounded-xl">
                  <div className="text-2xl font-bold text-purple-600">{getBadgeCount()}</div>
                  <div className="text-sm text-gray-600">Badges Earned</div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}