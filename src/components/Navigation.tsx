import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, BookOpen, Calculator, BookOpenText, Gamepad2, Users, Menu, X, Star } from 'lucide-react';
import { useProgress } from '../contexts/ProgressContext';

const navItems = [
  { path: '/', label: 'Home', icon: Home, color: 'text-blue-500' },
  { path: '/phonics', label: 'Phonics', icon: BookOpen, color: 'text-green-500' },
  { path: '/math', label: 'Math', icon: Calculator, color: 'text-orange-500' },
  { path: '/stories', label: 'Stories', icon: BookOpenText, color: 'text-purple-500' },
  { path: '/games', label: 'Games', icon: Gamepad2, color: 'text-pink-500' },
  { path: '/parents', label: 'Parents', icon: Users, color: 'text-gray-500' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { getTotalStars } = useProgress();

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 10 }}
              className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center"
            >
              <span className="text-white font-bold text-sm">EL</span>
            </motion.div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Early Learning
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link key={item.path} to={item.path}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all ${
                      isActive 
                        ? 'bg-gradient-to-r from-blue-100 to-purple-100 text-blue-600' 
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : item.color}`} />
                    <span className="font-medium">{item.label}</span>
                  </motion.div>
                </Link>
              );
            })}
            
            <div className="flex items-center space-x-1 ml-4 px-3 py-2 bg-yellow-100 rounded-full">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span className="text-yellow-600 font-bold">{getTotalStars()}</span>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden bg-white border-t"
        >
          <div className="px-4 py-2 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                    isActive 
                      ? 'bg-gradient-to-r from-blue-100 to-purple-100 text-blue-600' 
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : item.color}`} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
            
            <div className="flex items-center justify-center space-x-2 py-3">
              <Star className="w-5 h-5 text-yellow-500 fill-current" />
              <span className="text-yellow-600 font-bold">Total Stars: {getTotalStars()}</span>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}