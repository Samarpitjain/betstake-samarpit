import React from 'react';
import { Link } from 'react-router-dom';
import { Users } from 'lucide-react';

// Game gradient map for placeholder thumbnails
const gameGradients: Record<string, string> = {
  dice: 'bg-game-dice',
  mines: 'bg-game-mines',
  plinko: 'bg-game-plinko',
  coinflip: 'bg-game-coinflip',
  limbo: 'bg-game-limbo',
  balloon: 'bg-game-balloon',
  crash: 'bg-game-crash',
  solocrash: 'bg-game-solocrash',
  rush: 'bg-game-rush',
  wheel: 'bg-game-wheel',
  roulette: 'bg-game-roulette',
  fastparity: 'bg-game-fastparity',
  keno: 'bg-game-keno',
  hilo: 'bg-game-hilo',
  blackjack: 'bg-game-blackjack',
  tower: 'bg-game-tower',
  stairs: 'bg-game-stairs',
  rps: 'bg-game-rps',
  ludo: 'bg-game-ludo',
};

// Game emoji icons as visual identifiers
const gameIcons: Record<string, string> = {
  dice: '🎲',
  mines: '💣',
  plinko: '📍',
  coinflip: '🪙',
  limbo: '🚀',
  balloon: '🎈',
  crash: '📈',
  solocrash: '💥',
  rush: '⚡',
  wheel: '🎡',
  roulette: '🎰',
  fastparity: '⚡',
  keno: '🔢',
  hilo: '🃏',
  blackjack: '♠️',
  tower: '🏗️',
  stairs: '🪜',
  rps: '✊',
  ludo: '🎯',
};

interface GameCardProps {
  id: string;
  name: string;
  players?: string;
  category?: string;
  isLive?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function GameCard({
  id,
  name,
  players = '0',
  category,
  isLive = true,
  size = 'md',
}: GameCardProps) {
  const gradient = gameGradients[id] || 'bg-gradient-primary';
  const icon = gameIcons[id] || '🎮';

  const sizeClasses = {
    sm: 'w-[140px] flex-shrink-0',
    md: 'w-full',
    lg: 'w-full',
  };

  const thumbHeight = {
    sm: 'h-[100px]',
    md: 'h-[140px]',
    lg: 'h-[180px]',
  };

  return (
    <Link
      to={`/game/${id}`}
      className={`group block ${sizeClasses[size]}`}
    >
      <div className="card-hover p-0 overflow-hidden">
        {/* Gradient Thumbnail */}
        <div className={`relative ${gradient} ${thumbHeight[size]} flex items-center justify-center`}>
          <span className="text-4xl opacity-60 group-hover:opacity-90 group-hover:scale-110 transition-all duration-200">
            {icon}
          </span>

          {/* Live Badge */}
          {isLive && (
            <div className="absolute top-3 right-3">
              <span className="badge-live flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                Live
              </span>
            </div>
          )}

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-200" />
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="text-body-lg font-semibold text-text-primary truncate">
            {name}
          </h3>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-1.5 text-text-secondary">
              <Users size={12} />
              <span className="text-label text-secondary">{players}</span>
            </div>
            {category && (
              <span className="text-label-xs text-text-muted bg-surface-3 px-2 py-0.5 rounded-pill">
                {category}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
