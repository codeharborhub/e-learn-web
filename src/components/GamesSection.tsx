import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shuffle, CheckCircle, X, Star, RotateCcw, Trophy } from 'lucide-react';
import { useProgress } from '../contexts/ProgressContext';

interface MemoryCard {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

interface DragItem {
  id: number;
  emoji: string;
  category: string;
}

const memoryEmojis = ['🐶', '🐱', '🐰', '🦊', '🐻', '🐼', '🐸', '🦁'];
const categories = {
  animals: ['🐶', '🐱', '🐰', '🐻'],
  fruits: ['🍎', '🍌', '🍓', '🍊'],
  colors: ['🔴', '🔵', '🟡', '🟢']
};

const flashcards = [
  { question: '🍎', answer: 'Apple', category: 'fruits' },
  { question: '🐶', answer: 'Dog', category: 'animals' },
  { question: '🌞', answer: 'Sun', category: 'nature' },
  { question: '🚗', answer: 'Car', category: 'transport' },
  { question: '🏠', answer: 'House', category: 'buildings' },
  { question: '⭐', answer: 'Star', category: 'space' }
];

export default function GamesSection() {
  // Memory Game State
  const [memoryCards, setMemoryCards] = useState<MemoryCard[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number>(0);
  const [moves, setMoves] = useState<number>(0);
  const [memoryGameComplete, setMemoryGameComplete] = useState<boolean>(false);

  // Drag and Drop Game State
  const [dragItems, setDragItems] = useState<DragItem[]>([]);
  const [correctPlacements, setCorrectPlacements] = useState<Set<string>>(new Set());

  // Flashcard State
  const [currentCard, setCurrentCard] = useState<number>(0);
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [showAnswer, setShowAnswer] = useState<boolean>(false);
  const [flashcardScore, setFlashcardScore] = useState<number>(0);

  // Active Game
  const [activeGame, setActiveGame] = useState<'memory' | 'drag' | 'flashcards'>('memory');

  const { updateLesson, addBadge } = useProgress();

  // Initialize Memory Game
  const initMemoryGame = () => {
    const shuffled = [...memoryEmojis, ...memoryEmojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false
      }));
    
    setMemoryCards(shuffled);
    setFlippedCards([]);
    setMatchedPairs(0);
    setMoves(0);
    setMemoryGameComplete(false);
  };

  // Initialize Drag and Drop Game
  const initDragGame = () => {
    const allItems = Object.values(categories).flat();
    const shuffled = allItems.sort(() => Math.random() - 0.5).slice(0, 8);
    const items = shuffled.map((emoji, index) => {
      const category = Object.keys(categories).find(cat => 
        categories[cat as keyof typeof categories].includes(emoji)
      )!;
      return { id: index, emoji, category };
    });
    
    setDragItems(items);
    setCorrectPlacements(new Set());
  };

  useEffect(() => {
    initMemoryGame();
    initDragGame();
  }, []);

  // Memory Game Logic
  const flipCard = (cardId: number) => {
    if (flippedCards.length === 2 || memoryCards[cardId].isFlipped || memoryCards[cardId].isMatched) {
      return;
    }

    const newFlipped = [...flippedCards, cardId];
    setFlippedCards(newFlipped);

    setMemoryCards(prev => prev.map(card => 
      card.id === cardId ? { ...card, isFlipped: true } : card
    ));

    if (newFlipped.length === 2) {
      setMoves(prev => prev + 1);
      const [first, second] = newFlipped;
      
      if (memoryCards[first].emoji === memoryCards[second].emoji) {
        // Match found
        setTimeout(() => {
          setMemoryCards(prev => prev.map(card => 
            card.id === first || card.id === second 
              ? { ...card, isMatched: true }
              : card
          ));
          setMatchedPairs(prev => {
            const newPairs = prev + 1;
            if (newPairs === memoryEmojis.length) {
              setMemoryGameComplete(true);
              const stars = moves < 15 ? 3 : moves < 25 ? 2 : 1;
              updateLesson(`memory-game-${Date.now()}`, 100, stars);
            }
            return newPairs;
          });
          setFlippedCards([]);
        }, 1000);
      } else {
        // No match
        setTimeout(() => {
          setMemoryCards(prev => prev.map(card => 
            card.id === first || card.id === second 
              ? { ...card, isFlipped: false }
              : card
          ));
          setFlippedCards([]);
        }, 1500);
      }
    }
  };

  // Drag and Drop Logic
  const handleDrop = (emoji: string, category: string) => {
    const correctCategory = Object.keys(categories).find(cat => 
      categories[cat as keyof typeof categories].includes(emoji)
    );
    
    if (correctCategory === category) {
      setCorrectPlacements(prev => new Set([...prev, emoji]));
      updateLesson(`drag-drop-${emoji}`, 100, 2);
      
      if (correctPlacements.size + 1 >= 5) {
        addBadge('game-master');
      }
    }
  };

  // Flashcard Logic
  const checkFlashcardAnswer = () => {
    const correct = userAnswer.toLowerCase() === flashcards[currentCard].answer.toLowerCase();
    setShowAnswer(true);
    
    if (correct) {
      setFlashcardScore(prev => prev + 1);
      updateLesson(`flashcard-${currentCard}`, 100, correct ? 3 : 1);
    }
    
    setTimeout(() => {
      setCurrentCard(prev => (prev + 1) % flashcards.length);
      setUserAnswer('');
      setShowAnswer(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-pink-600 mb-4">
            Fun Games! 🎮
          </h1>
          <p className="text-xl text-gray-600">
            Play interactive games and win amazing prizes!
          </p>
        </motion.div>

        {/* Game Selection */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-3xl p-2 shadow-lg">
            {[
              { id: 'memory', label: 'Memory Game', icon: '🧠' },
              { id: 'drag', label: 'Sort & Drop', icon: '🎯' },
              { id: 'flashcards', label: 'Flashcards', icon: '📚' },
            ].map((game) => (
              <button
                key={game.id}
                onClick={() => setActiveGame(game.id as any)}
                className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                  activeGame === game.id
                    ? 'bg-pink-500 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {game.icon} {game.label}
              </button>
            ))}
          </div>
        </div>

        {/* Memory Game */}
        {activeGame === 'memory' && (
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Memory Match Game! 🧠
              </h2>
              <div className="flex justify-center space-x-6">
                <div className="bg-white px-4 py-2 rounded-full shadow-md">
                  <span className="text-purple-600 font-bold">Moves: {moves}</span>
                </div>
                <div className="bg-white px-4 py-2 rounded-full shadow-md">
                  <span className="text-green-600 font-bold">Pairs: {matchedPairs}/{memoryEmojis.length}</span>
                </div>
              </div>
              
              <button
                onClick={initMemoryGame}
                className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 inline-flex items-center space-x-2"
              >
                <RotateCcw className="w-5 h-5" />
                <span>New Game</span>
              </button>
            </div>

            <div className="grid grid-cols-4 gap-4 max-w-2xl mx-auto">
              {memoryCards.map((card) => (
                <motion.button
                  key={card.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => flipCard(card.id)}
                  className="aspect-square bg-white rounded-2xl shadow-lg flex items-center justify-center text-4xl font-bold transition-all duration-300"
                  style={{
                    backgroundColor: card.isMatched ? '#10B981' : card.isFlipped ? '#ffffff' : '#6366F1',
                    color: card.isFlipped || card.isMatched ? 'inherit' : 'white'
                  }}
                >
                  {card.isFlipped || card.isMatched ? card.emoji : '?'}
                </motion.button>
              ))}
            </div>

            {memoryGameComplete && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-8 text-center"
              >
                <div className="bg-yellow-100 p-6 rounded-3xl shadow-lg max-w-md mx-auto">
                  <Trophy className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    Congratulations! 🎉
                  </h3>
                  <p className="text-gray-600 mb-4">
                    You completed the memory game in {moves} moves!
                  </p>
                  <div className="flex justify-center">
                    {Array.from({ length: moves < 15 ? 3 : moves < 25 ? 2 : 1 }).map((_, i) => (
                      <Star key={i} className="w-6 h-6 text-yellow-500 fill-current" />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </motion.section>
        )}

        {/* Drag and Drop Game */}
        {activeGame === 'drag' && (
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl p-8"
          >
            <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
              Sort & Drop Game! 🎯
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Items to drag */}
              <div>
                <h3 className="text-xl font-bold mb-4 text-center">Drag these items:</h3>
                <div className="grid grid-cols-4 gap-4">
                  {dragItems.map((item) => (
                    <motion.div
                      key={item.id}
                      drag={!correctPlacements.has(item.emoji)}
                      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                      whileDrag={{ scale: 1.2, zIndex: 1000 }}
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl cursor-pointer transition-all duration-300 ${
                        correctPlacements.has(item.emoji)
                          ? 'bg-green-200 cursor-not-allowed opacity-50'
                          : 'bg-white shadow-lg hover:shadow-xl'
                      }`}
                    >
                      {item.emoji}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Drop zones */}
              <div>
                <h3 className="text-xl font-bold mb-4 text-center">Drop them here:</h3>
                <div className="space-y-4">
                  {Object.keys(categories).map((category) => (
                    <motion.div
                      key={category}
                      className="bg-white rounded-2xl p-4 border-4 border-dashed border-gray-300 min-h-[80px] transition-all duration-300"
                      whileHover={{ borderColor: '#10B981' }}
                      onDrop={(e) => {
                        e.preventDefault();
                        const emoji = e.dataTransfer?.getData('text/plain');
                        if (emoji) handleDrop(emoji, category);
                      }}
                      onDragOver={(e) => e.preventDefault()}
                    >
                      <div className="text-center">
                        <div className="font-bold text-gray-700 capitalize mb-2">
                          {category}
                        </div>
                        <div className="flex justify-center space-x-2">
                          {categories[category as keyof typeof categories]
                            .filter(emoji => correctPlacements.has(emoji))
                            .map((emoji, index) => (
                              <motion.div
                                key={index}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="text-2xl"
                              >
                                {emoji}
                              </motion.div>
                            ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            <div className="text-center mt-8">
              <div className="bg-white px-6 py-3 rounded-full shadow-md inline-block">
                <span className="text-green-600 font-bold">
                  Correct: {correctPlacements.size} / {dragItems.length}
                </span>
              </div>
              <button
                onClick={initDragGame}
                className="ml-4 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300"
              >
                <Shuffle className="w-5 h-5 inline mr-2" />
                New Challenge
              </button>
            </div>
          </motion.section>
        )}

        {/* Flashcards */}
        {activeGame === 'flashcards' && (
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-3xl p-8"
          >
            <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
              Flashcards Challenge! 📚
            </h2>

            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-6">
                <div className="bg-white px-4 py-2 rounded-full shadow-md inline-block">
                  <span className="text-orange-600 font-bold">
                    Score: {flashcardScore} / {currentCard + 1}
                  </span>
                </div>
              </div>

              <motion.div
                key={currentCard}
                initial={{ rotateY: 180, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                className="bg-white rounded-3xl p-8 shadow-lg text-center"
              >
                <div className="text-8xl mb-6">
                  {flashcards[currentCard].question}
                </div>
                
                <div className="text-2xl font-bold text-gray-700 mb-6">
                  What is this?
                </div>

                <input
                  type="text"
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && !showAnswer && checkFlashcardAnswer()}
                  placeholder="Type your answer..."
                  className="w-full max-w-md mx-auto px-6 py-3 rounded-full border-2 border-gray-300 focus:border-orange-500 focus:outline-none text-center text-xl font-semibold"
                  disabled={showAnswer}
                />

                <button
                  onClick={checkFlashcardAnswer}
                  disabled={!userAnswer || showAnswer}
                  className="mt-6 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-white px-8 py-3 rounded-full font-bold text-lg transition-all duration-300"
                >
                  Check Answer! ✨
                </button>

                {showAnswer && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-6 p-4 rounded-2xl ${
                      userAnswer.toLowerCase() === flashcards[currentCard].answer.toLowerCase()
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    <div className="text-xl font-bold">
                      {userAnswer.toLowerCase() === flashcards[currentCard].answer.toLowerCase() ? (
                        <div className="flex items-center justify-center space-x-2">
                          <CheckCircle className="w-6 h-6" />
                          <span>Correct! It's a {flashcards[currentCard].answer}! 🎉</span>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center space-x-2">
                          <X className="w-6 h-6" />
                          <span>It's a {flashcards[currentCard].answer}! Try again next time! 💪</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </motion.div>

              <div className="flex justify-center mt-6">
                <div className="flex space-x-2">
                  {flashcards.map((_, index) => (
                    <div
                      key={index}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentCard
                          ? 'bg-orange-500'
                          : index < currentCard
                          ? 'bg-green-400'
                          : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
}