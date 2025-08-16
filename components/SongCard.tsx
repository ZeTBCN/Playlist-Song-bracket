import React from 'react';

interface SongCardProps {
  songTitle: string;
  onClick: () => void;
  disabled?: boolean;
}

const SongCard: React.FC<SongCardProps> = ({ songTitle, onClick, disabled = false }) => {
  return (
    <div
      onClick={!disabled ? onClick : undefined}
      className={`
        w-48 h-64 md:w-64 md:h-80
        bg-gray-800 
        rounded-2xl 
        shadow-2xl 
        p-6 
        flex 
        items-center 
        justify-center 
        text-center 
        cursor-pointer 
        transition-all 
        duration-300 
        ease-in-out
        border-2 
        border-transparent
        hover:border-purple-500 
        hover:scale-105
        hover:shadow-purple-500/20
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      <h3 className="text-xl md:text-2xl font-bold text-gray-100">{songTitle}</h3>
    </div>
  );
};

export default SongCard;
