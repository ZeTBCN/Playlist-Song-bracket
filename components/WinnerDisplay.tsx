import React from 'react';
import type { Song } from '../types';
import { TrophyIcon, LoadingSpinner } from '../constants';

interface WinnerDisplayProps {
  winner: Song;
  description: string;
  isLoading: boolean;
  onRestart: () => void;
}

const WinnerDisplay: React.FC<WinnerDisplayProps> = ({ winner, description, isLoading, onRestart }) => {
  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center text-center p-4 animate-fade-in">
      <TrophyIcon className="w-24 h-24 text-yellow-400 mb-4" />
      <h1 className="text-2xl text-gray-300 mb-2">The Champion is...</h1>
      <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-6">
        {winner.title}
      </h2>
      
      <div className="min-h-[6rem] flex items-center justify-center w-full max-w-lg mb-8 p-4 bg-gray-800/50 rounded-lg">
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <p className="text-lg italic text-gray-300">"{description}"</p>
        )}
      </div>

      <button
        onClick={onRestart}
        className="px-8 py-3 bg-gray-700 text-white font-bold rounded-full hover:bg-gray-600 focus:outline-none focus:ring-4 focus:ring-gray-500 transition-all duration-300 ease-in-out transform hover:scale-105"
      >
        Play Again
      </button>
    </div>
  );
};

export default WinnerDisplay;
