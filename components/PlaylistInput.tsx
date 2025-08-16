import React, { useState } from 'react';
import { extractSongsFromPastedText } from '../services/geminiService';
import { LoadingSpinner } from '../constants';

interface PlaylistInputProps {
  onStart: (songs: string[]) => void;
}

const PlaylistInput: React.FC<PlaylistInputProps> = ({ onStart }) => {
  const [playlistText, setPlaylistText] = useState('');
  const [isExtracting, setIsExtracting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleExtractClick = async () => {
    setError(null);
    setIsExtracting(true);
    try {
      const songs = await extractSongsFromPastedText(playlistText);
      if (songs.length > 0) {
        setPlaylistText(songs.join('\n'));
      } else {
        setError("Couldn't find any songs in the pasted text. Please try copying the page again or enter songs manually.");
      }
    } catch (e: any) {
      setError(e.message || "An unknown error occurred during extraction.");
    } finally {
      setIsExtracting(false);
    }
  };

  const handleStartClick = () => {
    const songs = playlistText
      .split('\n')
      .map(s => s.trim())
      .filter(s => s.length > 0);
      
    if (songs.length < 2) {
      setError("Please provide at least two songs to start the battle.");
    } else {
      setError(null);
      onStart(songs);
    }
  };

  const placeholderText = `...then paste it all here.

Example:
Bohemian Rhapsody by Queen
Stairway to Heaven by Led Zeppelin
Hotel California by Eagles
...`;

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center text-center p-4">
      <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-4">
        Playlist Bracket Battle
      </h1>
      <div className="text-lg text-gray-400 mb-8 text-left max-w-lg bg-gray-800/50 p-4 rounded-lg border border-gray-700">
        <h2 className="font-bold text-gray-200 mb-2">How to Import Your Playlist:</h2>
        <ol className="list-decimal list-inside space-y-1 text-base">
          <li>Go to your playlist on the YouTube Music website.</li>
          <li>Select everything on the page (<kbd className="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-md">Ctrl</kbd>+<kbd className="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-md">A</kbd>).</li>
          <li>Copy it (<kbd className="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-md">Ctrl</kbd>+<kbd className="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-md">C</kbd>).</li>
          <li>Paste the content into the text box below.</li>
        </ol>
      </div>
      
      <textarea
        value={playlistText}
        onChange={(e) => setPlaylistText(e.target.value)}
        placeholder={placeholderText}
        className="w-full h-64 p-4 bg-gray-800 border-2 border-gray-700 rounded-lg text-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-300 resize-none mb-4"
        aria-label="Paste playlist content here"
      />
      
      {error && <p className="text-red-400 mb-4 animate-fade-in">{error}</p>}

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleExtractClick}
          disabled={!playlistText || isExtracting}
          className="px-6 py-3 w-60 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg disabled:bg-blue-800 disabled:cursor-not-allowed disabled:scale-100 flex items-center justify-center"
        >
          {isExtracting ? <LoadingSpinner /> : 'Extract Songs with AI'}
        </button>
        <button
          onClick={handleStartClick}
          disabled={isExtracting}
          className="px-6 py-3 w-60 bg-purple-600 text-white font-bold rounded-full hover:bg-purple-700 focus:outline-none focus:ring-4 focus:ring-purple-300 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg disabled:bg-purple-800 disabled:cursor-not-allowed"
        >
          Start the Battle!
        </button>
      </div>
      <p className="text-sm text-gray-500 mt-4">You can also paste a simple list of songs directly.</p>
    </div>
  );
};

export default PlaylistInput;
