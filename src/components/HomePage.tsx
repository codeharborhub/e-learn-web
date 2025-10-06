import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Calculator, BookOpenText, Gamepad2, Star, Trophy, Target } from 'lucide-react';
import { useProgress } from '../contexts/ProgressContext';

const learningCards = [
  {
    title: 'Phonics Fun',
    description: 'Learn letters, sounds, and build words!',
    icon: BookOpen,
    path: '/phonics',
    color: 'from-green-400 to-green-600',
    bgColor: 'bg-green-50',
    textColor: 'text-green-600',
  },
  {
    title: 'Math Magic',
    description: 'Count, solve puzzles, and explore shapes!',
    icon: Calculator,
    path: '/math',
    color: 'from-orange-400 to-orange-600',
    bgColor: 'bg-orange-50',
    textColor: 'text-orange-600',
  },
  {
    title: 'Story Time',
    description: 'Listen to amazing stories and adventures!',
    icon: BookOpenText,
    path: '/stories',
    color: 'from-purple-400 to-purple-600',
    bgColor: 'bg-purple-50',
    textColor: 'text-purple-600',
  },
  {
    title: 'Fun Games',
    description: 'Play interactive games and win prizes!',
    icon: Gamepad2,
    path: '/games',
    color: 'from-pink-400 to-pink-600',
    bgColor: 'bg-pink-50',
    textColor: 'text-pink-600',
  },
];

export default function HomePage() {
  const { getTotalStars, getCompletedLessons, getBadgeCount, progress } = useProgress();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden bg-gradient-to-br from-blue-400 via-purple-500 to-pink-400 text-white py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Welcome to
            <span className="block bg-gradient-to-r from-yellow-300 to-yellow-100 bg-clip-text text-transparent">
              Early Learning!
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-xl md:text-2xl mb-8 text-white/90"
          >
            🎉 Fun learning adventures for kids! 🚀
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex justify-center space-x-8 mb-8"
          >
            <div className="text-center">
              <div className="text-3xl font-bold">{getTotalStars()}</div>
              <div className="text-sm text-white/80">Stars Earned ⭐</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">{getCompletedLessons()}</div>
              <div className="text-sm text-white/80">Lessons Done 📚</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">{getBadgeCount()}</div>
              <div className="text-sm text-white/80">Badges Won 🏆</div>
            </div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-20 left-10 text-6xl opacity-20"
        >
          🌟
        </motion.div>
        <motion.div
          animate={{ y: [0, 10, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-32 right-16 text-4xl opacity-20"
        >
          🎨
        </motion.div>
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute bottom-32 left-20 text-5xl opacity-20"
        >
          🚀
        </motion.div>
      </motion.section>

      {/* Learning Cards */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800"
        >
          Choose Your Adventure! 🗺️
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {learningCards.map((card, index) => {
            const Icon = card.icon;
            
            return (
              <motion.div key={index} variants={itemVariants}>
                <Link to={card.path}>
                  <motion.div
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className={`${card.bgColor} p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-white`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`w-16 h-16 bg-gradient-to-r ${card.color} rounded-2xl flex items-center justify-center mb-6 mx-auto`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>
                    
                    <h3 className={`text-2xl font-bold mb-3 text-center ${card.textColor}`}>
                      {card.title}
                    </h3>
                    
                    <p className="text-gray-600 text-center text-lg">
                      {card.description}
                    </p>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Progress Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-yellow-100 to-orange-100 py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-gray-800">Your Learning Journey 🎯</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-3xl shadow-lg"
            >
              <Star className="w-12 h-12 text-yellow-500 mx-auto mb-4 fill-current" />
              <h3 className="text-2xl font-bold text-yellow-600 mb-2">Level {progress.level}</h3>
              <p className="text-gray-600">Keep learning to level up!</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-3xl shadow-lg"
            >
              <Trophy className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-orange-600 mb-2">{getBadgeCount()} Badges</h3>
              <p className="text-gray-600">Amazing achievements!</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-3xl shadow-lg"
            >
              <Target className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-green-600 mb-2">{getCompletedLessons()} Completed</h3>
              <p className="text-gray-600">Great job learning!</p>
            </motion.div>
          </div>

          {progress.badges.filter(b => b.earned).length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-12"
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-800">Recent Badges 🏆</h3>
              <div className="flex justify-center space-x-4 flex-wrap gap-4">
                {progress.badges.filter(b => b.earned).slice(-3).map((badge) => (
                  <motion.div
                    key={badge.id}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    className="bg-white p-4 rounded-2xl shadow-md text-center min-w-[120px]"
                  >
                    <div className="text-3xl mb-2">{badge.icon}</div>
                    <div className="text-sm font-semibold text-gray-800">{badge.name}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </motion.section>
    </div>
  );
}