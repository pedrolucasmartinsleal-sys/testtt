
import React, { useState, useEffect, useCallback } from 'react';
import { AppState, Question } from './types';
import { QUESTIONS } from './constants';
import { QuizOption } from './components/QuizOption';

const QUESTION_TIME = 90;

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('START');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isExiting, setIsExiting] = useState(false);

  const currentQuestion: Question = QUESTIONS[currentIndex];

  const handleStart = () => {
    setAppState('QUIZ');
    setCurrentIndex(0);
    setScore(0);
    setTimeLeft(QUESTION_TIME);
    setSelectedOption(null);
    setIsExiting(false);
  };

  const handleNext = useCallback(() => {
    setIsExiting(true);
    setTimeout(() => {
      if (currentIndex < QUESTIONS.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setAppState('QUIZ');
        setTimeLeft(QUESTION_TIME);
        setSelectedOption(null);
        setIsExiting(false);
      } else {
        setAppState('RESULT');
        setIsExiting(false);
      }
    }, 600);
  }, [currentIndex]);

  const handleSelect = (index: number) => {
    if (appState !== 'QUIZ' || selectedOption !== null) return;
    setSelectedOption(index);
    
    setTimeout(() => {
      if (currentQuestion.options[index].isCorrect) {
        const points = Math.round(10000 + (timeLeft / QUESTION_TIME) * 5000);
        setScore(prev => prev + points);
      }
      setAppState('FEEDBACK');
    }, 1500);
  };

  useEffect(() => {
    let timer: number;
    if (appState === 'QUIZ' && timeLeft > 0 && selectedOption === null && !isExiting) {
      timer = window.setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && appState === 'QUIZ') {
      setAppState('FEEDBACK');
    }
    return () => clearInterval(timer);
  }, [appState, timeLeft, selectedOption, isExiting]);

  const Logo = () => (
    <div className="flex flex-col items-center">
      <div className="relative">
        <div className="absolute -inset-2 bg-yellow-400 blur-sm opacity-50 rounded-lg"></div>
        <div className="relative bg-[#000066] p-4 border-4 border-yellow-400 rounded-lg transform -skew-x-12">
          <div className="text-white text-5xl md:text-7xl font-black logo-text">
            SHOW <span className="text-yellow-400 text-3xl md:text-5xl align-middle">do</span> SEGUNDÃO
          </div>
        </div>
      </div>
    </div>
  );

  if (appState === 'START') {
    return (
      <div className="show-bg flex flex-col items-center justify-center p-6 text-white text-center">
        <div className="mb-12 animate-pop">
           <Logo />
        </div>
        <div className="bg-[#cc0000] p-8 rounded-[40px] border-4 border-white shadow-2xl max-w-2xl">
          <h2 className="text-3xl font-black mb-4 uppercase tracking-tighter">
            CAN YOU ANSWER {QUESTIONS.length} QUESTIONS?
          </h2>
          <button
            onClick={handleStart}
            className="bg-yellow-400 hover:bg-yellow-300 text-[#000066] font-black text-3xl px-16 py-6 rounded-full border-4 border-white shadow-xl transition-all active:scale-95"
          >
            START THE SHOW!
          </button>
        </div>
        <div className="mt-12 opacity-80 text-sm font-bold tracking-widest uppercase">
          Powered By: The Best Group (Isaque, Kauan, Lucas, Pedro, Rhyan, Vitão and William)
        </div>
      </div>
    );
  }

  if (appState === 'RESULT') {
    return (
      <div className="show-bg flex flex-col items-center justify-center p-6 text-white text-center">
        <Logo />
        <div className="bg-white text-[#000066] p-12 rounded-[50px] shadow-2xl max-w-lg w-full mt-10 border-8 border-yellow-400">
          <h2 className="text-4xl font-black mb-2 uppercase">Awesome!</h2>
          <p className="text-xl mb-2 font-bold text-gray-500 uppercase">Your accumulated earnings:</p>
          <div className="text-6xl font-black text-[#cc0000] mb-8 drop-shadow-lg">
            $ {score.toLocaleString()}
          </div>
          <button
            onClick={handleStart}
            className="w-full bg-[#cc0000] hover:bg-red-500 text-white font-black text-2xl py-6 rounded-full border-4 border-white transition-colors shadow-lg uppercase"
          >
            NEW GAME
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="show-bg min-h-screen flex flex-col p-4 md:p-8 overflow-hidden">
      <div 
        className={`flex-1 flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto w-full items-center ${isExiting ? 'question-exit' : 'question-enter'}`}
        key={currentIndex}
      >
        <div className="w-full lg:w-2/5 flex flex-col gap-6">
          <div className="animate-pop">
            <Logo />
          </div>
          
          <div className="relative aspect-video bg-[#000066] rounded-3xl border-4 border-white overflow-hidden shadow-2xl">
            <img
              src={currentQuestion.imageUrl}
              alt="Question detail"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-[#cc0000] p-6 rounded-[30px] border-4 border-white shadow-xl">
            <p className="text-white text-lg md:text-xl font-bold uppercase leading-tight text-center">
              Trust in your knowlegde! Level: {currentIndex < 5 ? 'Easy' : currentIndex < 10 ? 'Medium' : 'Hard'}
            </p>
          </div>
        </div>

        <div className="w-full lg:w-3/5 flex flex-col gap-6">
          <div className="bg-[#cc0000] p-8 rounded-[40px] border-4 border-white shadow-2xl relative">
            <div className="absolute -top-4 -left-4 bg-yellow-400 text-[#000066] font-black px-6 py-2 rounded-full border-2 border-white shadow-md text-xl">
              P {currentIndex + 1}
            </div>
            <div className="absolute -top-4 -right-4 bg-white text-[#cc0000] font-black px-6 py-2 rounded-full border-2 border-[#cc0000] shadow-md text-xl animate-pulse">
              {timeLeft}s
            </div>
            <h2 className="text-white text-2xl md:text-3xl lg:text-4xl font-black uppercase text-center leading-tight drop-shadow-lg mt-2">
              {currentQuestion.text}
            </h2>
          </div>

          <div className="flex flex-col gap-4 mt-4">
            {currentQuestion.options.map((opt, idx) => (
              <QuizOption
                key={idx}
                option={opt}
                index={idx}
                onSelect={handleSelect}
                disabled={selectedOption !== null || isExiting}
                showFeedback={appState === 'FEEDBACK'}
                isCorrect={opt.isCorrect}
                isSelected={selectedOption === idx}
              />
            ))}
          </div>

          {appState === 'FEEDBACK' && !isExiting && (
            <div className="flex justify-center mt-6 animate-pop">
              <button
                onClick={handleNext}
                className="bg-yellow-400 hover:bg-yellow-300 text-[#000066] font-black px-16 py-4 rounded-full border-4 border-white text-3xl shadow-2xl transition-transform animate-bounce"
              >
                NEXT
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 flex justify-between items-end border-t border-white/20 pt-4 text-white/50 font-bold uppercase tracking-widest text-xs md:text-sm">
        <div>QUESTION {currentIndex + 1} OF {QUESTIONS.length}</div>
        <div className="text-yellow-400">EARNINGS: $ {score.toLocaleString()}</div>
        <div className="hidden md:block">Show do Segundão</div>
      </div>
    </div>
  );
};

export default App;
