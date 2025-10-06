import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, CheckCircle, X, Star, RotateCcw } from 'lucide-react';
import { useProgress } from '../contexts/ProgressContext';

const shapes = ['🔴', '🔵', '🟡', '🟢', '🟣', '🟠'];
const shapeNames = ['Red Circle', 'Blue Circle', 'Yellow Circle', 'Green Circle', 'Purple Circle', 'Orange Circle'];

interface MathProblem {
  num1: number;
  num2: number;
  operator: '+' | '-';
  answer: number;
}

interface ShapeCount {
  shape: string;
  count: number;
}

export default function MathSection() {
  const [currentProblem, setCurrentProblem] = useState<MathProblem | null>(null);
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [showResult, setShowResult] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [problemsSolved, setProblemsSolved] = useState<number>(0);
  const [currentShapeCount, setCurrentShapeCount] = useState<ShapeCount | null>(null);
  const [shapeAnswer, setShapeAnswer] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'arithmetic' | 'counting' | 'shapes'>('counting');
  const [selectedShape, setSelectedShape] = useState<number | null>(null);
  
  const { updateLesson } = useProgress();

  const generateProblem = () => {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * num1) + 1; // Ensure positive results
    const operator = Math.random() > 0.5 ? '+' : '-';
    const answer = operator === '+' ? num1 + num2 : num1 - num2;
    
    setCurrentProblem({ num1, num2, operator, answer });
    setUserAnswer('');
    setShowResult(false);
  };

  const generateShapeCount = () => {
    const shapeIndex = Math.floor(Math.random() * shapes.length);
    const count = Math.floor(Math.random() * 10) + 1;
    
    setCurrentShapeCount({ shape: shapes[shapeIndex], count });
    setShapeAnswer('');
    setShowResult(false);
  };

  const checkAnswer = () => {
    if (!currentProblem) return;
    
    const isCorrect = parseInt(userAnswer) === currentProblem.answer;
    setShowResult(true);
    
    if (isCorrect) {
      setScore(prev => prev + 10);
      setProblemsSolved(prev => prev + 1);
      updateLesson(`math-problem-${problemsSolved}`, 100, 3);
      
      setTimeout(() => {
        generateProblem();
      }, 2000);
    } else {
      setTimeout(() => {
        setShowResult(false);
        setUserAnswer('');
      }, 2000);
    }
  };

  const checkShapeAnswer = () => {
    if (!currentShapeCount) return;
    
    const isCorrect = parseInt(shapeAnswer) === currentShapeCount.count;
    setShowResult(true);
    
    if (isCorrect) {
      setScore(prev => prev + 10);
      setProblemsSolved(prev => prev + 1);
      updateLesson(`counting-${problemsSolved}`, 100, 3);
      
      setTimeout(() => {
        generateShapeCount();
      }, 2000);
    } else {
      setTimeout(() => {
        setShowResult(false);
        setShapeAnswer('');
      }, 2000);
    }
  };

  const handleShapeClick = (index: number) => {
    setSelectedShape(index);
    updateLesson(`shape-recognition-${index}`, 100, 2);
  };

  useEffect(() => {
    generateProblem();
    generateShapeCount();
  }, []);

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1.2;
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-orange-600 mb-4">
            Math Magic! 🧮
          </h1>
          <p className="text-xl text-gray-600">
            Count, solve, and explore the wonderful world of numbers!
          </p>
          
          <div className="flex justify-center items-center space-x-6 mt-6">
            <div className="bg-yellow-100 px-4 py-2 rounded-full">
              <span className="text-yellow-600 font-bold">Score: {score}</span>
            </div>
            <div className="bg-green-100 px-4 py-2 rounded-full">
              <span className="text-green-600 font-bold">Solved: {problemsSolved}</span>
            </div>
          </div>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-2xl p-2 shadow-lg">
            {[
              { id: 'counting', label: 'Counting', icon: '🔢' },
              { id: 'arithmetic', label: 'Math', icon: '➕' },
              { id: 'shapes', label: 'Shapes', icon: '🔵' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-orange-500 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Counting Section */}
        {activeTab === 'counting' && (
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8"
          >
            <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
              Count the Shapes! 🔢
            </h2>

            {currentShapeCount && (
              <motion.div
                key={`${currentShapeCount.shape}-${currentShapeCount.count}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-2xl mx-auto text-center"
              >
                <div className="mb-8">
                  <p className="text-2xl font-semibold text-gray-700 mb-6">
                    How many shapes do you see?
                  </p>
                  
                  <div className="grid grid-cols-5 gap-4 justify-center mb-8 max-w-lg mx-auto">
                    {Array.from({ length: currentShapeCount.count }).map((_, index) => (
                      <motion.div
                        key={index}
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="text-6xl"
                      >
                        {currentShapeCount.shape}
                      </motion.div>
                    ))}
                  </div>

                  <div className="grid grid-cols-5 gap-4 max-w-md mx-auto mb-6">
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                      <motion.button
                        key={num}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setShapeAnswer(num.toString())}
                        className={`w-12 h-12 rounded-xl font-bold text-xl transition-all duration-300 ${
                          shapeAnswer === num.toString()
                            ? 'bg-blue-500 text-white'
                            : 'bg-white text-blue-600 hover:bg-blue-100'
                        }`}
                      >
                        {num}
                      </motion.button>
                    ))}
                  </div>

                  <button
                    onClick={checkShapeAnswer}
                    disabled={!shapeAnswer}
                    className="bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300"
                  >
                    Check Answer! ✨
                  </button>

                  {showResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`mt-6 p-4 rounded-2xl ${
                        parseInt(shapeAnswer) === currentShapeCount.count
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      <div className="text-xl font-bold">
                        {parseInt(shapeAnswer) === currentShapeCount.count ? (
                          <div className="flex items-center justify-center space-x-2">
                            <CheckCircle className="w-6 h-6" />
                            <span>Perfect! That's {currentShapeCount.count}! 🎉</span>
                          </div>
                        ) : (
                          <span>Try again! Count carefully! 💪</span>
                        )}
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </motion.section>
        )}

        {/* Arithmetic Section */}
        {activeTab === 'arithmetic' && (
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl p-8"
          >
            <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
              Solve the Math Problems! ➕➖
            </h2>

            {currentProblem && (
              <motion.div
                key={`${currentProblem.num1}-${currentProblem.operator}-${currentProblem.num2}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-xl mx-auto text-center"
              >
                <div className="bg-white rounded-3xl p-8 shadow-lg mb-6">
                  <div className="flex items-center justify-center space-x-4 text-6xl font-bold text-gray-700 mb-8">
                    <span>{currentProblem.num1}</span>
                    <span className={currentProblem.operator === '+' ? 'text-green-500' : 'text-red-500'}>
                      {currentProblem.operator}
                    </span>
                    <span>{currentProblem.num2}</span>
                    <span>=</span>
                    <span className="text-blue-500">?</span>
                  </div>

                  <div className="grid grid-cols-5 gap-3 max-w-md mx-auto mb-6">
                    {Array.from({ length: 20 }, (_, i) => i).map((num) => (
                      <motion.button
                        key={num}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setUserAnswer(num.toString())}
                        className={`w-12 h-12 rounded-xl font-bold transition-all duration-300 ${
                          userAnswer === num.toString()
                            ? 'bg-orange-500 text-white'
                            : 'bg-white border-2 border-orange-200 text-orange-600 hover:bg-orange-100'
                        }`}
                      >
                        {num}
                      </motion.button>
                    ))}
                  </div>

                  <div className="flex justify-center space-x-4">
                    <button
                      onClick={() => setUserAnswer('')}
                      className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300"
                    >
                      <RotateCcw className="w-5 h-5" />
                    </button>
                    <button
                      onClick={checkAnswer}
                      disabled={!userAnswer}
                      className="bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white px-8 py-3 rounded-full font-bold transition-all duration-300"
                    >
                      Check Answer! 🎯
                    </button>
                  </div>

                  {showResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`mt-6 p-4 rounded-2xl ${
                        parseInt(userAnswer) === currentProblem.answer
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      <div className="text-xl font-bold">
                        {parseInt(userAnswer) === currentProblem.answer ? (
                          <div className="flex items-center justify-center space-x-2">
                            <CheckCircle className="w-6 h-6" />
                            <span>Excellent! The answer is {currentProblem.answer}! 🎉</span>
                          </div>
                        ) : (
                          <span>Try again! The answer is {currentProblem.answer}! 💪</span>
                        )}
                      </div>
                      {parseInt(userAnswer) === currentProblem.answer && (
                        <div className="flex justify-center mt-2">
                          {Array.from({ length: 3 }).map((_, i) => (
                            <Star key={i} className="w-6 h-6 text-yellow-500 fill-current" />
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </motion.section>
        )}

        {/* Shapes Section */}
        {activeTab === 'shapes' && (
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8"
          >
            <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
              Learn About Shapes! 🔵🟡🔴
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {shapes.map((shape, index) => (
                <motion.button
                  key={index}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    handleShapeClick(index);
                    speakText(shapeNames[index]);
                  }}
                  className={`p-8 rounded-3xl transition-all duration-300 ${
                    selectedShape === index
                      ? 'bg-white shadow-xl border-4 border-purple-400'
                      : 'bg-white shadow-lg hover:shadow-xl border-2 border-transparent'
                  }`}
                >
                  <div className="text-8xl mb-4">{shape}</div>
                  <div className="text-lg font-semibold text-gray-700">
                    {shapeNames[index]}
                  </div>
                  {selectedShape === index && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="mt-2"
                    >
                      <div className="flex justify-center">
                        {Array.from({ length: 2 }).map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </motion.button>
              ))}
            </div>

            {selectedShape !== null && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 text-center"
              >
                <div className="bg-white p-6 rounded-3xl shadow-lg max-w-md mx-auto">
                  <div className="text-6xl mb-4">{shapes[selectedShape]}</div>
                  <h3 className="text-2xl font-bold text-gray-700 mb-2">
                    {shapeNames[selectedShape]}
                  </h3>
                  <button
                    onClick={() => speakText(shapeNames[selectedShape])}
                    className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300"
                  >
                    🔊 Say it again!
                  </button>
                </div>
              </motion.div>
            )}
          </motion.section>
        )}
      </div>
    </div>
  );
}