import React, { useState, useMemo } from 'react';
import PlaylistInput from './components/PlaylistInput';
import WinnerDisplay from './components/WinnerDisplay';
import SongCard from './components/SongCard';
import { GameState } from './types';
import type { Song } from './types';
import { generateWinnerDescription } from './services/geminiService';

const shuffle = <T,>(array: T[]): T[] => {
  let currentIndex = array.length;
  let randomIndex;

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }

  return array;
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Input);
  const [allSongs, setAllSongs] = useState<Song[]>([]);
  const [currentRoundSongs, setCurrentRoundSongs] = useState<Song[]>([]);
  const [nextRoundSongs, setNextRoundSongs] = useState<Song[]>([]);
  const [currentMatchupIndex, setCurrentMatchupIndex] = useState<number>(0);
  const [roundNumber, setRoundNumber] = useState<number>(1);
  const [winner, setWinner] = useState<Song | null>(null);
  const [winnerDescription, setWinnerDescription] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleStartTournament = (songTitles: string[]) => {
    const initialSongs: Song[] = songTitles.map((title, index) => ({ id: index, title }));
    const shuffledSongs = shuffle(initialSongs);
    
    setAllSongs(initialSongs);
    setCurrentRoundSongs(shuffledSongs);
    setNextRoundSongs([]);
    setCurrentMatchupIndex(0);
    setWinner(null);
    setWinnerDescription('');
    setError(null);
    setRoundNumber(1);
    setGameState(GameState.Tournament);
  };

  const handleVote = (selectedSong: Song) => {
    const newNextRoundSongs = [...nextRoundSongs, selectedSong];
    const totalMatchups = Math.floor(currentRoundSongs.length / 2);

    if (currentMatchupIndex + 1 === totalMatchups) {
      let finalNextRoundSongs = [...newNextRoundSongs];
      if (currentRoundSongs.length % 2 === 1) {
        finalNextRoundSongs.push(currentRoundSongs[currentRoundSongs.length - 1]);
      }
      
      if (finalNextRoundSongs.length === 1) {
        handleTournamentEnd(finalNextRoundSongs[0]);
      } else {
        setCurrentRoundSongs(shuffle(finalNextRoundSongs));
        setNextRoundSongs([]);
        setCurrentMatchupIndex(0);
        setRoundNumber(prev => prev + 1);
      }
    } else {
      setCurrentMatchupIndex(prev => prev + 1);
      setNextRoundSongs(newNextRoundSongs);
    }
  };

  const handleTournamentEnd = async (finalWinner: Song) => {
    setWinner(finalWinner);
    setGameState(GameState.Winner);
    setIsLoading(true);
    try {
      const description = await generateWinnerDescription(finalWinner.title);
      setWinnerDescription(description);
    } catch (e) {
      console.error(e);
      setWinnerDescription("Couldn't generate a winner's speech, but this song is still the champion!");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRestart = () => {
    setGameState(GameState.Input);
    setAllSongs([]);
    setCurrentRoundSongs([]);
    setNextRoundSongs([]);
    setCurrentMatchupIndex(0);
    setWinner(null);
    setError(null);
  };
  
  const totalRounds = useMemo(() => {
    if (allSongs.length === 0) return 0;
    return Math.ceil(Math.log2(allSongs.length));
  }, [allSongs.length]);

  const renderContent = () => {
    switch (gameState) {
      case GameState.Input:
        return <PlaylistInput onStart={handleStartTournament} />;
      case GameState.Winner:
        if (!winner) return null;
        return <WinnerDisplay winner={winner} description={winnerDescription} isLoading={isLoading} onRestart={handleRestart} />;
      case GameState.Tournament:
        if (currentRoundSongs.length < 2) {
          if (currentRoundSongs.length === 1 && !winner) {
             handleTournamentEnd(currentRoundSongs[0]);
          }
          return <div>Loading next round...</div>;
        }

        const song1 = currentRoundSongs[currentMatchupIndex * 2];
        const song2 = currentRoundSongs[currentMatchupIndex * 2 + 1];
        const totalMatchupsInRound = Math.floor(currentRoundSongs.length / 2);

        return (
          <div className="flex flex-col items-center w-full animate-fade-in">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold text-purple-400">Round {roundNumber} / {totalRounds}</h2>
              <p className="text-gray-400">Matchup {currentMatchupIndex + 1} of {totalMatchupsInRound}</p>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 w-full">
              {song1 && <SongCard songTitle={song1.title} onClick={() => handleVote(song1)} />}
              <span className="text-4xl font-extrabold text-gray-500 my-4 md:my-0">VS</span>
              {song2 && <SongCard songTitle={song2.title} onClick={() => handleVote(song2)} />}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 font-sans relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-gray-900 via-gray-900 to-purple-900/40 z-0"></div>
        <div className="relative z-10 w-full flex flex-col items-center justify-center">
            {error && <div className="absolute top-4 bg-red-500 text-white p-3 rounded-lg shadow-lg">{error}</div>}
            {renderContent()}
        </div>
    </main>
  );
};

export default App;
