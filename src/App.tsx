import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import HomePage from './components/HomePage';
import Navigation from './components/Navigation';
import PhonicsSection from './components/PhonicsSection';
import MathSection from './components/MathSection';
import StorytellingSection from './components/StorytellingSection';
import GamesSection from './components/GamesSection';
import ParentsDashboard from './components/ParentsDashboard';
import ProgressProvider from './contexts/ProgressContext';

function App() {
  return (
    <ProgressProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
          <Navigation />
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="pt-20"
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/phonics" element={<PhonicsSection />} />
              <Route path="/math" element={<MathSection />} />
              <Route path="/stories" element={<StorytellingSection />} />
              <Route path="/games" element={<GamesSection />} />
              <Route path="/parents" element={<ParentsDashboard />} />
            </Routes>
          </motion.main>
        </div>
      </Router>
    </ProgressProvider>
  );
}

export default App;