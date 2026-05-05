import { useState, useMemo } from 'react';
import { Search, ChevronDown, Gamepad2, Star, Zap, Swords, Users, Sparkles } from 'lucide-react';
import GameCard from '@/components/ui/GameCard';
import { ALL_GAMES } from '../page';

const CATEGORIES = [
  { id: 'all', label: 'All', icon: Gamepad2 },
  { id: 'casino', label: 'Casino Classics', icon: Star },
  { id: 'instant', label: 'Instant Win', icon: Zap },
  { id: 'cards', label: 'Card Games', icon: Swords },
  { id: 'multi', label: 'Multiplayer', icon: Users },
  { id: 'new', label: 'New', icon: Sparkles },
];

const CATEGORY_MAP: Record<string, string> = {
  casino: 'Casino Classic',
  instant: 'Instant Win',
  cards: 'Card Games',
  multi: 'Multiplayer',
};

export default function GamesPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredGames = useMemo(() => {
    let games = ALL_GAMES;

    if (search) {
      games = games.filter(g =>
        g.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (activeCategory !== 'all') {
      const catLabel = CATEGORY_MAP[activeCategory];
      if (catLabel) {
        games = games.filter(g => g.category === catLabel);
      }
    }

    return games;
  }, [search, activeCategory]);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-h1 text-text-primary mb-1">All Games</h1>
        <p className="text-body text-text-secondary">{ALL_GAMES.length} games available</p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
        <input
          className="input pl-12 w-full"
          placeholder="Search games..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Filter Bar */}
      <div className="flex items-center justify-between gap-4 mb-8 overflow-x-auto scrollbar-hidden pb-2">
        <div className="flex items-center gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 whitespace-nowrap ${
                activeCategory === cat.id ? 'pill-active' : 'pill'
              }`}
            >
              <cat.icon size={14} />
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex-shrink-0">
          <button className="pill flex items-center gap-2">
            Sort by: Popular <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* Games Grid */}
      {filteredGames.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filteredGames.map(game => (
            <GameCard key={game.id} {...game} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <Gamepad2 size={48} className="mx-auto text-text-muted mb-4" />
          <p className="text-h3 text-text-secondary mb-2">No games found</p>
          <p className="text-body text-text-muted">Try a different search or category</p>
        </div>
      )}

      {/* Results count */}
      <div className="mt-8 text-center">
        <p className="text-label text-text-muted">
          Showing {filteredGames.length} of {ALL_GAMES.length} games
        </p>
      </div>
    </div>
  );
}
