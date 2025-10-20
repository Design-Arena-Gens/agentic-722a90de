'use client';

import { useState, useEffect } from 'react';
import { Trophy, Clock, Star, RefreshCw, Play } from 'lucide-react';

interface Game {
  id: string;
  name: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export default function MathGames() {
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState<{ question: string; answer: number } | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [streak, setStreak] = useState(0);

  const games: Game[] = [
    {
      id: 'speed-math',
      name: 'Speed Math',
      description: 'Solve as many problems as you can in 60 seconds',
      difficulty: 'easy',
    },
    {
      id: 'equation-master',
      name: 'Equation Master',
      description: 'Solve algebraic equations quickly',
      difficulty: 'medium',
    },
    {
      id: 'geometry-challenge',
      name: 'Geometry Challenge',
      description: 'Calculate areas and perimeters',
      difficulty: 'medium',
    },
    {
      id: 'fraction-frenzy',
      name: 'Fraction Frenzy',
      description: 'Master fraction operations',
      difficulty: 'hard',
    },
  ];

  useEffect(() => {
    if (isPlaying && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setIsPlaying(false);
    }
  }, [isPlaying, timeLeft]);

  const generateQuestion = () => {
    if (selectedGame === 'speed-math') {
      const num1 = Math.floor(Math.random() * 20) + 1;
      const num2 = Math.floor(Math.random() * 20) + 1;
      const operations = ['+', '-', '*'];
      const operation = operations[Math.floor(Math.random() * operations.length)];
      
      let answer = 0;
      let question = '';
      
      switch (operation) {
        case '+':
          answer = num1 + num2;
          question = `${num1} + ${num2}`;
          break;
        case '-':
          answer = num1 - num2;
          question = `${num1} - ${num2}`;
          break;
        case '*':
          answer = num1 * num2;
          question = `${num1} × ${num2}`;
          break;
      }
      
      return { question, answer };
    } else if (selectedGame === 'equation-master') {
      const x = Math.floor(Math.random() * 10) + 1;
      const b = Math.floor(Math.random() * 20) + 1;
      const c = x * 2 + b;
      return { question: `2x + ${b} = ${c}`, answer: x };
    } else if (selectedGame === 'geometry-challenge') {
      const side = Math.floor(Math.random() * 10) + 1;
      const answer = side * side;
      return { question: `Area of square with side ${side}`, answer };
    } else {
      const num1 = Math.floor(Math.random() * 5) + 1;
      const num2 = Math.floor(Math.random() * 5) + 1;
      const num3 = Math.floor(Math.random() * 5) + 1;
      const num4 = Math.floor(Math.random() * 5) + 1;
      const answer = parseFloat(((num1 / num2) + (num3 / num4)).toFixed(2));
      return { question: `${num1}/${num2} + ${num3}/${num4}`, answer };
    }
  };

  const startGame = (gameId: string) => {
    setSelectedGame(gameId);
    setScore(0);
    setTimeLeft(60);
    setIsPlaying(true);
    setStreak(0);
    setCurrentQuestion(generateQuestion());
  };

  const checkAnswer = () => {
    if (!currentQuestion) return;
    
    const answer = parseFloat(userAnswer);
    if (Math.abs(answer - currentQuestion.answer) < 0.01) {
      setScore(score + 10 + streak * 2);
      setStreak(streak + 1);
    } else {
      setStreak(0);
    }
    
    setUserAnswer('');
    setCurrentQuestion(generateQuestion());
  };

  if (selectedGame && isPlaying) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {games.find(g => g.id === selectedGame)?.name}
          </h2>
          <button
            onClick={() => {
              setIsPlaying(false);
              setSelectedGame(null);
            }}
            className="text-gray-600 hover:text-gray-800"
          >
            Exit Game
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg text-center">
            <Clock className="mx-auto mb-2 text-blue-600" size={24} />
            <div className="text-2xl font-bold">{timeLeft}s</div>
            <div className="text-sm text-gray-600">Time Left</div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg text-center">
            <Trophy className="mx-auto mb-2 text-green-600" size={24} />
            <div className="text-2xl font-bold">{score}</div>
            <div className="text-sm text-gray-600">Score</div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg text-center">
            <Star className="mx-auto mb-2 text-yellow-600" size={24} />
            <div className="text-2xl font-bold">{streak}</div>
            <div className="text-sm text-gray-600">Streak</div>
          </div>
        </div>

        {currentQuestion && (
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-8 rounded-lg mb-6">
            <div className="text-center mb-6">
              <div className="text-4xl font-bold text-gray-800 mb-4">
                {currentQuestion.question}
              </div>
            </div>
            <div className="flex gap-4 max-w-md mx-auto">
              <input
                type="number"
                step="0.01"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && checkAnswer()}
                placeholder="Your answer"
                className="flex-1 px-4 py-3 text-xl border-2 border-indigo-300 rounded-lg focus:border-indigo-600 focus:outline-none"
                autoFocus
              />
              <button
                onClick={checkAnswer}
                className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 font-semibold"
              >
                Submit
              </button>
            </div>
          </div>
        )}

        {timeLeft === 0 && (
          <div className="bg-gray-50 p-6 rounded-lg text-center">
            <h3 className="text-2xl font-bold mb-2">Game Over!</h3>
            <p className="text-xl mb-4">Final Score: {score}</p>
            <button
              onClick={() => startGame(selectedGame)}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 flex items-center gap-2 mx-auto"
            >
              <RefreshCw size={20} />
              Play Again
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Math Games</h2>
        <div className="flex items-center gap-2 text-gray-600">
          <Trophy size={20} />
          <span>Choose a game to start</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {games.map(game => (
          <div
            key={game.id}
            className="border-2 border-gray-200 rounded-lg p-6 hover:border-indigo-400 hover:shadow-lg transition-all cursor-pointer"
            onClick={() => startGame(game.id)}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{game.name}</h3>
                <p className="text-gray-600">{game.description}</p>
              </div>
              <Play className="text-indigo-600" size={32} />
            </div>
            <div className="flex items-center justify-between">
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  game.difficulty === 'easy'
                    ? 'bg-green-100 text-green-800'
                    : game.difficulty === 'medium'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {game.difficulty.charAt(0).toUpperCase() + game.difficulty.slice(1)}
              </span>
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center gap-2">
                <Play size={16} />
                Play
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Game Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-start gap-3">
            <Clock className="text-indigo-600 mt-1" size={20} />
            <div>
              <h4 className="font-semibold">Timed Challenges</h4>
              <p className="text-sm text-gray-600">Race against the clock</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Star className="text-indigo-600 mt-1" size={20} />
            <div>
              <h4 className="font-semibold">Streak Bonuses</h4>
              <p className="text-sm text-gray-600">Earn extra points for consecutive correct answers</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Trophy className="text-indigo-600 mt-1" size={20} />
            <div>
              <h4 className="font-semibold">Score Tracking</h4>
              <p className="text-sm text-gray-600">Track your performance</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
