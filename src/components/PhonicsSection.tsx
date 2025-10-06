import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, Star, CheckCircle, Play } from 'lucide-react';
import { useProgress } from '../contexts/ProgressContext';

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const phonicsWords = {
  A: ['Apple', 'Ant', 'Airplane'],
  B: ['Ball', 'Bear', 'Butterfly'],
  C: ['Cat', 'Car', 'Cake'],
  D: ['Dog', 'Duck', 'Drum'],
  E: ['Elephant', 'Egg', 'Eagle'],
  F: ['Fish', 'Frog', 'Fire'],
  G: ['Giraffe', 'Grapes', 'Guitar'],
  H: ['House', 'Hat', 'Horse'],
  I: ['Ice', 'Igloo', 'Insect'],
  J: ['Jar', 'Jump', 'Juice'],
  K: ['Kite', 'Key', 'Kangaroo'],
  L: ['Lion', 'Leaf', 'Lemon'],
  M: ['Mouse', 'Moon', 'Milk'],
  N: ['Nest', 'Nut', 'Net'],
  O: ['Orange', 'Owl', 'Ocean'],
  P: ['Pig', 'Pizza', 'Pencil'],
  Q: ['Queen', 'Quilt', 'Question'],
  R: ['Rabbit', 'Rain', 'Robot'],
  S: ['Sun', 'Snake', 'Star'],
  T: ['Tiger', 'Tree', 'Truck'],
  U: ['Umbrella', 'Up', 'Under'],
  V: ['Van', 'Violin', 'Vegetable'],
  W: ['Water', 'Whale', 'Window'],
  X: ['X-ray', 'Xylophone', 'Box'],
  Y: ['Yellow', 'Yo-yo', 'Yarn'],
  Z: ['Zebra', 'Zoo', 'Zero']
};

interface WordBuildingGame {
  word: string;
  scrambled: string[];
  image: string;
}

const wordBuildingGames: WordBuildingGame[] = [
  { word: 'CAT', scrambled: ['T', 'A', 'C'], image: '🐱' },
  { word: 'DOG', scrambled: ['G', 'D', 'O'], image: '🐶' },
  { word: 'SUN', scrambled: ['N', 'S', 'U'], image: '☀️' },
  { word: 'BAT', scrambled: ['T', 'B', 'A'], image: '🦇' },
  { word: 'BEE', scrambled: ['E', 'B', 'E'], image: '🐝' },
];

export default function PhonicsSection() {
  const [selectedLetter, setSelectedLetter] = useState<string>('A');
  const [currentGame, setCurrentGame] = useState<number>(0);
  const [gameAnswer, setGameAnswer] = useState<string>('');
  const [showResult, setShowResult] = useState<boolean>(false);
  const { updateLesson } = useProgress();

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1.2;
      speechSynthesis.speak(utterance);
    }
  };

  const speakLetter = (letter: string) => {
    speakText(`${letter}. ${letter} is for ${phonicsWords[letter as keyof typeof phonicsWords][0]}`);
  };

  const handleWordBuilding = () => {
    const correct = gameAnswer === wordBuildingGames[currentGame].word;
    setShowResult(true);
    
    if (correct) {
      const stars = 3;
      updateLesson(`word-building-${currentGame}`, 100, stars);
      speakText(`Excellent! You spelled ${wordBuildingGames[currentGame].word} correctly!`);
      
      setTimeout(() => {
        setCurrentGame((prev) => (prev + 1) % wordBuildingGames.length);
        setGameAnswer('');
        setShowResult(false);
      }, 2000);
    } else {
      speakText('Try again! You can do it!');
      setTimeout(() => {
        setShowResult(false);
        setGameAnswer('');
      }, 2000);
    }
  };

  const addLetterToAnswer = (letter: string) => {
    if (gameAnswer.length < wordBuildingGames[currentGame].word.length) {
      setGameAnswer(prev => prev + letter);
    }
  };

  const clearAnswer = () => {
    setGameAnswer('');
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-green-600 mb-4">
            Phonics Fun! 📚
          </h1>
          <p className="text-xl text-gray-600">
            Learn letters, sounds, and build amazing words!
          </p>
        </motion.div>

        {/* Alphabet Grid */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
            Click the Letters! 🔤
          </h2>
          
          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-4 mb-8">
            {alphabet.map((letter, index) => (
              <motion.button
                key={letter}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: index * 0.02 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  setSelectedLetter(letter);
                  speakLetter(letter);
                }}
                className={`w-16 h-16 rounded-2xl font-bold text-2xl transition-all duration-300 ${
                  selectedLetter === letter
                    ? 'bg-green-500 text-white shadow-lg scale-110'
                    : 'bg-white text-green-600 hover:bg-green-100 shadow-md'
                }`}
              >
                {letter}
              </motion.button>
            ))}
          </div>

          {/* Selected Letter Details */}
          <motion.div
            key={selectedLetter}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-8 shadow-lg max-w-2xl mx-auto"
          >
            <div className="text-center">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="text-8xl font-bold text-green-600 mb-4"
              >
                {selectedLetter}
              </motion.div>
              
              <button
                onClick={() => speakLetter(selectedLetter)}
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-semibold mb-6 inline-flex items-center space-x-2 transition-all duration-300"
              >
                <Volume2 className="w-5 h-5" />
                <span>Say "{selectedLetter}"</span>
              </button>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {phonicsWords[selectedLetter as keyof typeof phonicsWords].map((word, index) => (
                  <motion.button
                    key={word}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => speakText(word)}
                    className="bg-green-100 hover:bg-green-200 text-green-700 p-4 rounded-2xl font-semibold transition-all duration-300"
                  >
                    <div className="text-2xl mb-2">
                      {selectedLetter} is for...
                    </div>
                    <div className="text-xl font-bold">{word}</div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* Word Building Game */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8"
        >
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
            Word Building Challenge! 🏗️
          </h2>

          <div className="max-w-2xl mx-auto">
            <motion.div
              key={currentGame}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center mb-8"
            >
              <div className="text-6xl mb-4">
                {wordBuildingGames[currentGame].image}
              </div>
              <div className="text-2xl font-bold text-gray-700 mb-6">
                Spell this word:
              </div>
              
              <div className="flex justify-center space-x-2 mb-6">
                {Array.from({ length: wordBuildingGames[currentGame].word.length }).map((_, index) => (
                  <div
                    key={index}
                    className="w-16 h-16 border-4 border-dashed border-gray-300 rounded-2xl flex items-center justify-center text-2xl font-bold text-gray-600 bg-white"
                  >
                    {gameAnswer[index] || '?'}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6 max-w-md mx-auto">
                {wordBuildingGames[currentGame].scrambled.map((letter, index) => (
                  <motion.button
                    key={`${letter}-${index}`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => addLetterToAnswer(letter)}
                    className="w-16 h-16 bg-blue-500 hover:bg-blue-600 text-white rounded-2xl font-bold text-2xl transition-all duration-300"
                    disabled={gameAnswer.includes(letter) && letter !== 'E'}
                  >
                    {letter}
                  </motion.button>
                ))}
              </div>

              <div className="flex justify-center space-x-4">
                <button
                  onClick={clearAnswer}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300"
                >
                  Clear
                </button>
                <button
                  onClick={handleWordBuilding}
                  disabled={gameAnswer.length !== wordBuildingGames[currentGame].word.length}
                  className="bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 inline-flex items-center space-x-2"
                >
                  <Play className="w-5 h-5" />
                  <span>Check Answer!</span>
                </button>
              </div>

              {showResult && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`mt-6 p-4 rounded-2xl ${
                    gameAnswer === wordBuildingGames[currentGame].word
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  <div className="flex items-center justify-center space-x-2 text-xl font-bold">
                    {gameAnswer === wordBuildingGames[currentGame].word ? (
                      <>
                        <CheckCircle className="w-6 h-6" />
                        <span>Perfect! Well done! 🎉</span>
                      </>
                    ) : (
                      <>
                        <span>Try again! You're doing great! 💪</span>
                      </>
                    )}
                  </div>
                  {gameAnswer === wordBuildingGames[currentGame].word && (
                    <div className="flex justify-center mt-2">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <Star key={i} className="w-6 h-6 text-yellow-500 fill-current" />
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </motion.div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}