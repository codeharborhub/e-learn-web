import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, BookOpen, Volume2, Star } from 'lucide-react';
import { useProgress } from '../contexts/ProgressContext';

interface Story {
  id: string;
  title: string;
  content: string[];
  illustrations: string[];
  moral: string;
}

const stories: Story[] = [
  {
    id: 'brave-rabbit',
    title: 'The Brave Little Rabbit',
    content: [
      'Once upon a time, in a beautiful meadow, lived a small rabbit named Benny.',
      'Benny was smaller than all the other rabbits, but he had the biggest heart.',
      'One day, a fox came to the meadow and scared all the animals.',
      'While everyone hid, brave little Benny had an idea.',
      'He gathered all his friends and they worked together to scare the fox away.',
      'From that day on, everyone knew that being small doesn\'t mean you can\'t be brave!'
    ],
    illustrations: ['🐰', '💚', '🦊', '💡', '🤝', '⭐'],
    moral: 'Being brave means doing the right thing, even when you\'re scared.'
  },
  {
    id: 'magic-paintbrush',
    title: 'The Magic Paintbrush',
    content: [
      'Luna was a young artist who loved to paint beautiful pictures.',
      'One magical morning, she found a sparkly paintbrush in her garden.',
      'When Luna painted with the magic brush, her pictures came to life!',
      'She painted flowers that smelled wonderful and butterflies that danced.',
      'Luna shared her magic with everyone in the village.',
      'She learned that the best magic happens when you share it with others.'
    ],
    illustrations: ['🎨', '✨', '🖌️', '🌸', '🦋', '🏘️'],
    moral: 'Sharing your talents makes the world more beautiful for everyone.'
  },
  {
    id: 'friendly-dragon',
    title: 'The Friendly Dragon',
    content: [
      'In a castle high on a mountain lived a dragon named Spark.',
      'Everyone thought Spark was scary because he was big and breathed fire.',
      'But Spark was actually very lonely and just wanted friends.',
      'One day, a little girl named Emma wasn\'t afraid of Spark.',
      'She discovered that Spark used his fire to light up dark caves for lost travelers.',
      'Soon, everyone realized that Spark was the kindest dragon ever!'
    ],
    illustrations: ['🐉', '🏰', '🔥', '👧', '💡', '❤️'],
    moral: 'Don\'t judge others by how they look - kindness comes in all shapes and sizes.'
  }
];

export default function StorytellingSection() {
  const [selectedStory, setSelectedStory] = useState<Story>(stories[0]);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [isReading, setIsReading] = useState<boolean>(false);
  const [hasCompleted, setHasCompleted] = useState<Set<string>>(new Set());
  const { updateLesson, addBadge } = useProgress();

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.7;
      utterance.pitch = 1.1;
      utterance.onend = () => {
        if (currentPage < selectedStory.content.length - 1) {
          setTimeout(() => {
            setCurrentPage(prev => prev + 1);
          }, 1000);
        } else {
          setIsReading(false);
          completeStory();
        }
      };
      speechSynthesis.speak(utterance);
    }
  };

  const startReading = () => {
    setIsReading(true);
    speakText(selectedStory.content[currentPage]);
  };

  const stopReading = () => {
    setIsReading(false);
    speechSynthesis.cancel();
  };

  const completeStory = () => {
    if (!hasCompleted.has(selectedStory.id)) {
      setHasCompleted(prev => new Set([...prev, selectedStory.id]));
      updateLesson(`story-${selectedStory.id}`, 100, 3);
      
      // Check for story lover badge
      if (hasCompleted.size + 1 >= 5) {
        addBadge('story-lover');
      }
    }
  };

  const nextPage = () => {
    if (currentPage < selectedStory.content.length - 1) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1);
    }
  };

  const resetStory = () => {
    setCurrentPage(0);
    stopReading();
  };

  const selectStory = (story: Story) => {
    setSelectedStory(story);
    setCurrentPage(0);
    stopReading();
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-purple-600 mb-4">
            Story Time! 📖
          </h1>
          <p className="text-xl text-gray-600">
            Listen to amazing adventures and learn important lessons!
          </p>
        </motion.div>

        {/* Story Selection */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
            Choose Your Adventure! 🌟
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stories.map((story, index) => (
              <motion.button
                key={story.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => selectStory(story)}
                className={`p-6 rounded-3xl transition-all duration-300 ${
                  selectedStory.id === story.id
                    ? 'bg-purple-100 border-4 border-purple-400 shadow-xl'
                    : 'bg-white shadow-lg hover:shadow-xl border-2 border-transparent'
                }`}
              >
                <div className="text-4xl mb-4">{story.illustrations[0]}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {story.title}
                </h3>
                {hasCompleted.has(story.id) && (
                  <div className="flex justify-center">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                )}
              </motion.button>
            ))}
          </div>
        </motion.section>

        {/* Story Reader */}
        <motion.section
          key={selectedStory.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 max-w-4xl mx-auto"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              {selectedStory.title}
            </h2>
            <div className="flex justify-center space-x-2 mb-4">
              {selectedStory.content.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentPage
                      ? 'bg-purple-500'
                      : index < currentPage
                      ? 'bg-green-400'
                      : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>

          <motion.div
            key={`${selectedStory.id}-${currentPage}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-3xl p-8 shadow-lg mb-8 text-center"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="text-8xl mb-6"
            >
              {selectedStory.illustrations[currentPage]}
            </motion.div>
            
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed font-medium">
              {selectedStory.content[currentPage]}
            </p>
          </motion.div>

          {/* Controls */}
          <div className="flex justify-center items-center space-x-4 mb-6">
            <button
              onClick={prevPage}
              disabled={currentPage === 0}
              className="bg-gray-500 hover:bg-gray-600 disabled:bg-gray-300 text-white p-3 rounded-full transition-all duration-300"
            >
              ←
            </button>

            <button
              onClick={resetStory}
              className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full transition-all duration-300"
            >
              <RotateCcw className="w-6 h-6" />
            </button>

            {!isReading ? (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={startReading}
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 flex items-center space-x-2"
              >
                <Play className="w-6 h-6" />
                <span>Read to Me! 🔊</span>
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={stopReading}
                className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 flex items-center space-x-2"
              >
                <Pause className="w-6 h-6" />
                <span>Pause</span>
              </motion.button>
            )}

            <button
              onClick={() => speakText(selectedStory.content[currentPage])}
              className="bg-purple-500 hover:bg-purple-600 text-white p-3 rounded-full transition-all duration-300"
            >
              <Volume2 className="w-6 h-6" />
            </button>

            <button
              onClick={nextPage}
              disabled={currentPage === selectedStory.content.length - 1}
              className="bg-gray-500 hover:bg-gray-600 disabled:bg-gray-300 text-white p-3 rounded-full transition-all duration-300"
            >
              →
            </button>
          </div>

          {/* Story completion and moral */}
          {currentPage === selectedStory.content.length - 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-6 rounded-3xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  📚 Story Complete! 📚
                </h3>
                <div className="text-lg text-gray-700 mb-4 italic">
                  <strong>Lesson learned:</strong> {selectedStory.moral}
                </div>
                {hasCompleted.has(selectedStory.id) && (
                  <div className="flex justify-center space-x-1">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <Star className="w-8 h-8 text-yellow-500 fill-current" />
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </motion.section>
      </div>
    </div>
  );
}