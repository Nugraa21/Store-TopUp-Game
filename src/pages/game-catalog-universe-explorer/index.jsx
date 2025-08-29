import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import GameCard from './components/GameCard';
import FilterSidebar from './components/FilterSidebar';
import SearchBar from './components/SearchBar';
import RecentlyViewed from './components/RecentlyViewed';
import ComparisonTool from './components/ComparisonTool';
import LoadingGrid from './components/LoadingGrid';

const GameCatalogUniverseExplorer = () => {
  const [games, setGames] = useState([]);
  const [filteredGames, setFilteredGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popularity');
  const [currentPage, setCurrentPage] = useState(1);
  const [isFilterSidebarOpen, setIsFilterSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  const [comparedGames, setComparedGames] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [showComparison, setShowComparison] = useState(false);

  const gamesPerPage = 12;

  // Mock games data
  const mockGames = [
    {
      id: 1,
      name: "Mobile Legends: Bang Bang",
      developer: "Moonton",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop",
      playerCount: 2500000,
      rating: 4.5,
      categories: ["MOBA", "Mobile"],
      topUpDenominations: [5, 10, 20, 50, 100],
      popularity: "trending",
      discount: 15,
      bonusPercentage: 20,
      platforms: ["mobile"],
      genres: ["moba"],
      paymentMethods: ["card", "paypal", "wallet"],
      regions: ["global", "asia"]
    },
    {
      id: 2,
      name: "PUBG Mobile",
      developer: "KRAFTON",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop",
      playerCount: 1800000,
      rating: 4.3,
      categories: ["Battle Royale", "Mobile"],
      topUpDenominations: [10, 25, 50, 100, 200],
      popularity: "popular",
      platforms: ["mobile"],
      genres: ["battle-royale"],
      paymentMethods: ["card", "paypal", "crypto"],
      regions: ["global"]
    },
    {
      id: 3,
      name: "Free Fire",
      developer: "Garena",
      image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&h=300&fit=crop",
      playerCount: 3200000,
      rating: 4.2,
      categories: ["Battle Royale", "Mobile"],
      topUpDenominations: [5, 15, 30, 75, 150],
      popularity: "trending",
      discount: 10,
      platforms: ["mobile"],
      genres: ["battle-royale"],
      paymentMethods: ["card", "wallet", "bank"],
      regions: ["global", "sea"]
    },
    {
      id: 4,
      name: "League of Legends",
      developer: "Riot Games",
      image: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&h=300&fit=crop",
      playerCount: 1500000,
      rating: 4.6,
      categories: ["MOBA", "PC"],
      topUpDenominations: [10, 20, 35, 50, 100],
      popularity: "popular",
      bonusPercentage: 15,
      platforms: ["pc"],
      genres: ["moba"],
      paymentMethods: ["card", "paypal", "crypto"],
      regions: ["global", "na", "eu"]
    },
    {
      id: 5,
      name: "Genshin Impact",
      developer: "miHoYo",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
      playerCount: 2100000,
      rating: 4.4,
      categories: ["RPG", "Mobile", "PC"],
      topUpDenominations: [5, 15, 30, 60, 100],
      popularity: "rising",
      platforms: ["mobile", "pc"],
      genres: ["rpg"],
      paymentMethods: ["card", "paypal", "wallet"],
      regions: ["global"]
    },
    {
      id: 6,
      name: "Clash of Clans",
      developer: "Supercell",
      image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=300&fit=crop",
      playerCount: 1200000,
      rating: 4.5,
      categories: ["Strategy", "Mobile"],
      topUpDenominations: [5, 10, 20, 50, 100],
      popularity: "popular",
      platforms: ["mobile"],
      genres: ["strategy"],
      paymentMethods: ["card", "paypal", "wallet"],
      regions: ["global"]
    },
    {
      id: 7,
      name: "Call of Duty: Mobile",
      developer: "Activision",
      image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=300&fit=crop",
      playerCount: 1900000,
      rating: 4.3,
      categories: ["FPS", "Mobile"],
      topUpDenominations: [10, 25, 50, 100, 200],
      popularity: "popular",
      discount: 20,
      platforms: ["mobile"],
      genres: ["fps"],
      paymentMethods: ["card", "paypal", "crypto"],
      regions: ["global", "na"]
    },
    {
      id: 8,
      name: "Fortnite",
      developer: "Epic Games",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop",
      playerCount: 2800000,
      rating: 4.1,
      categories: ["Battle Royale", "PC", "Console"],
      topUpDenominations: [10, 25, 50, 100, 150],
      popularity: "trending",
      platforms: ["pc", "console"],
      genres: ["battle-royale"],
      paymentMethods: ["card", "paypal", "crypto"],
      regions: ["global"]
    }
  ];

  // Mock recently viewed games
  const mockRecentlyViewed = [
    {
      id: 1,
      name: "Mobile Legends",
      developer: "Moonton",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100&h=100&fit=crop",
      lastViewed: "2h ago"
    },
    {
      id: 4,
      name: "League of Legends",
      developer: "Riot Games",
      image: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=100&h=100&fit=crop",
      lastViewed: "1d ago"
    },
    {
      id: 5,
      name: "Genshin Impact",
      developer: "miHoYo",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop",
      lastViewed: "3d ago"
    }
  ];

  // Initialize data
  useEffect(() => {
    const loadGames = async () => {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setGames(mockGames);
      setFilteredGames(mockGames);
      setRecentlyViewed(mockRecentlyViewed);
      setLoading(false);
    };

    loadGames();
  }, []);

  // Filter and search logic
  useEffect(() => {
    let filtered = [...games];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered?.filter(game =>
        game?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        game?.developer?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        game?.categories?.some(cat => cat?.toLowerCase()?.includes(searchQuery?.toLowerCase()))
      );
    }

    // Apply category filters
    Object.entries(filters)?.forEach(([category, values]) => {
      if (values && values?.length > 0) {
        filtered = filtered?.filter(game => {
          switch (category) {
            case 'platform':
              return values?.some(value => game?.platforms?.includes(value));
            case 'genre':
              return values?.some(value => game?.genres?.includes(value));
            case 'popularity':
              return values?.includes(game?.popularity);
            case 'payment':
              return values?.some(value => game?.paymentMethods?.includes(value));
            case 'region':
              return values?.some(value => game?.regions?.includes(value));
            default:
              return true;
          }
        });
      }
    });

    // Apply sorting
    filtered?.sort((a, b) => {
      switch (sortBy) {
        case 'alphabetical':
          return a?.name?.localeCompare(b?.name);
        case 'newest':
          return b?.id - a?.id; // Assuming higher ID means newer
        case 'deals':
          return (b?.discount || 0) - (a?.discount || 0);
        case 'rating':
          return b?.rating - a?.rating;
        case 'players':
          return b?.playerCount - a?.playerCount;
        case 'popularity':
        default:
          const popularityOrder = { trending: 3, popular: 2, rising: 1 };
          return (popularityOrder?.[b?.popularity] || 0) - (popularityOrder?.[a?.popularity] || 0);
      }
    });

    setFilteredGames(filtered);
    setCurrentPage(1);
  }, [games, filters, searchQuery, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredGames?.length / gamesPerPage);
  const currentGames = filteredGames?.slice(
    (currentPage - 1) * gamesPerPage,
    currentPage * gamesPerPage
  );

  // Event handlers
  const handleFilterChange = (category, values) => {
    setFilters(prev => ({
      ...prev,
      [category]: values
    }));
  };

  const handleClearFilters = () => {
    setFilters({});
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleSortChange = (sort) => {
    setSortBy(sort);
  };

  const handleAddToWishlist = (gameId) => {
    console.log('Added to wishlist:', gameId);
    // Implement wishlist logic
  };

  const handleQuickBuy = (gameId) => {
    console.log('Quick buy:', gameId);
    // Implement quick buy logic
  };

  const handleAddToComparison = (gameId) => {
    const game = games?.find(g => g?.id === gameId);
    if (game && !comparedGames?.find(g => g?.id === gameId) && comparedGames?.length < 4) {
      setComparedGames(prev => [...prev, game]);
      setShowComparison(true);
    }
  };

  const handleRemoveFromComparison = (gameId) => {
    setComparedGames(prev => prev?.filter(g => g?.id !== gameId));
  };

  const handleClearComparison = () => {
    setComparedGames([]);
    setShowComparison(false);
  };

  const handleClearRecentlyViewed = () => {
    setRecentlyViewed([]);
  };

  const getActiveFilterCount = () => {
    return Object.values(filters)?.reduce((count, filterArray) => {
      return count + (Array.isArray(filterArray) ? filterArray?.length : 0);
    }, 0);
  };

  return (
    <>
      <Helmet>
        <title>Game Catalog - Universe Explorer | Nugra Store</title>
        <meta name="description" content="Explore our comprehensive gaming universe with advanced filtering, instant top-ups, and competitive pricing. Discover your next gaming adventure." />
        <meta name="keywords" content="game catalog, gaming top-ups, mobile games, PC games, game credits, digital currency" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Page Header */}
            <div className="mb-8">
              <div className="flex items-center space-x-3 mb-4">
                <Icon name="Gamepad2" size={32} className="text-accent" />
                <div>
                  <h1 className="text-3xl font-bold text-holographic">
                    Game Universe Explorer
                  </h1>
                  <p className="text-text-secondary mt-1">
                    Discover, compare, and top-up your favorite games instantly
                  </p>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center space-x-6 text-sm text-text-muted">
                <div className="flex items-center space-x-2">
                  <Icon name="Gamepad2" size={16} />
                  <span className="font-gaming">{games?.length} Games Available</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Users" size={16} />
                  <span className="font-gaming">500K+ Active Gamers</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gaming-accent rounded-full animate-pulse-glow"></div>
                  <span className="font-gaming">Live Updates</span>
                </div>
              </div>
            </div>

            {/* Recently Viewed */}
            {recentlyViewed?.length > 0 && (
              <RecentlyViewed
                games={recentlyViewed}
                onClearHistory={handleClearRecentlyViewed}
                className="mb-8"
              />
            )}

            <div className="flex flex-col lg:flex-row gap-8">
              {/* Filter Sidebar */}
              <div className="lg:w-80 flex-shrink-0">
                <FilterSidebar
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                  isOpen={isFilterSidebarOpen}
                  onToggle={() => setIsFilterSidebarOpen(!isFilterSidebarOpen)}
                />
              </div>

              {/* Main Content */}
              <div className="flex-1">
                {/* Search and Controls */}
                <div className="mb-6">
                  <SearchBar
                    onSearch={handleSearch}
                    onSortChange={handleSortChange}
                    currentSort={sortBy}
                  />

                  {/* Mobile Filter Toggle */}
                  <div className="flex items-center justify-between mt-4 lg:hidden">
                    <Button
                      variant="outline"
                      onClick={() => setIsFilterSidebarOpen(true)}
                      iconName="Filter"
                      iconPosition="left"
                    >
                      Filters
                      {getActiveFilterCount() > 0 && (
                        <span className="ml-2 w-5 h-5 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-xs font-bold">
                          {getActiveFilterCount()}
                        </span>
                      )}
                    </Button>

                    <div className="flex items-center space-x-2">
                      <Button
                        variant={viewMode === 'grid' ? 'default' : 'outline'}
                        size="icon"
                        onClick={() => setViewMode('grid')}
                      >
                        <Icon name="LayoutGrid" size={16} />
                      </Button>
                      <Button
                        variant={viewMode === 'list' ? 'default' : 'outline'}
                        size="icon"
                        onClick={() => setViewMode('list')}
                      >
                        <Icon name="List" size={16} />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Results Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <h2 className="text-xl font-semibold text-text-primary">
                      {searchQuery ? `Search results for "${searchQuery}"` : 'All Games'}
                    </h2>
                    <span className="text-text-muted">
                      ({filteredGames?.length} games found)
                    </span>
                  </div>

                  {/* Desktop View Toggle */}
                  <div className="hidden lg:flex items-center space-x-2">
                    <Button
                      variant={viewMode === 'grid' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setViewMode('grid')}
                      iconName="LayoutGrid"
                    >
                      Grid
                    </Button>
                    <Button
                      variant={viewMode === 'list' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setViewMode('list')}
                      iconName="List"
                    >
                      List
                    </Button>
                  </div>
                </div>

                {/* Active Filters */}
                {getActiveFilterCount() > 0 && (
                  <div className="mb-6 p-4 bg-surface/30 rounded-lg border border-border">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-text-primary">
                        Active Filters ({getActiveFilterCount()})
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleClearFilters}
                        className="text-text-muted hover:text-error"
                      >
                        Clear All
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(filters)?.map(([category, values]) =>
                        values?.map((value) => (
                          <span
                            key={`${category}-${value}`}
                            className="inline-flex items-center space-x-2 px-3 py-1 bg-accent/10 text-accent border border-accent/20 rounded-full text-sm"
                          >
                            <span>{value}</span>
                            <button
                              onClick={() => {
                                const newValues = values?.filter(v => v !== value);
                                handleFilterChange(category, newValues);
                              }}
                              className="hover:text-accent/80"
                            >
                              <Icon name="X" size={12} />
                            </button>
                          </span>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {/* Games Grid/List */}
                {loading ? (
                  <LoadingGrid count={12} />
                ) : filteredGames?.length === 0 ? (
                  <div className="text-center py-16">
                    <Icon name="Search" size={64} className="text-text-muted mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-text-primary mb-2">
                      No games found
                    </h3>
                    <p className="text-text-secondary mb-6">
                      Try adjusting your filters or search terms
                    </p>
                    <Button
                      variant="outline"
                      onClick={handleClearFilters}
                      iconName="RotateCcw"
                      iconPosition="left"
                    >
                      Reset Filters
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className={`${
                      viewMode === 'grid' ?'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' :'space-y-4'
                    }`}>
                      {currentGames?.map((game) => (
                        <GameCard
                          key={game?.id}
                          game={game}
                          onAddToWishlist={handleAddToWishlist}
                          onQuickBuy={handleQuickBuy}
                        />
                      ))}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                      <div className="flex items-center justify-center space-x-2 mt-12">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                          disabled={currentPage === 1}
                          iconName="ChevronLeft"
                        >
                          Previous
                        </Button>
                        
                        <div className="flex items-center space-x-1">
                          {[...Array(Math.min(5, totalPages))]?.map((_, i) => {
                            const pageNum = i + 1;
                            return (
                              <Button
                                key={pageNum}
                                variant={currentPage === pageNum ? 'default' : 'outline'}
                                size="sm"
                                onClick={() => setCurrentPage(pageNum)}
                                className="w-10"
                              >
                                {pageNum}
                              </Button>
                            );
                          })}
                          {totalPages > 5 && (
                            <>
                              <span className="text-text-muted">...</span>
                              <Button
                                variant={currentPage === totalPages ? 'default' : 'outline'}
                                size="sm"
                                onClick={() => setCurrentPage(totalPages)}
                                className="w-10"
                              >
                                {totalPages}
                              </Button>
                            </>
                          )}
                        </div>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                          disabled={currentPage === totalPages}
                          iconName="ChevronRight"
                          iconPosition="right"
                        >
                          Next
                        </Button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </main>

        {/* Comparison Tool */}
        <ComparisonTool
          comparedGames={comparedGames}
          onRemoveFromComparison={handleRemoveFromComparison}
          onClearComparison={handleClearComparison}
          isVisible={showComparison && comparedGames?.length > 0}
          onToggle={() => setShowComparison(!showComparison)}
        />

        {/* Floating Action Button for Comparison */}
        {comparedGames?.length > 0 && (
          <Button
            variant="default"
            size="lg"
            onClick={() => setShowComparison(true)}
            className="fixed bottom-6 right-6 z-30 gaming-glow shadow-gaming rounded-full"
            iconName="GitCompare"
            iconPosition="left"
          >
            Compare ({comparedGames?.length})
          </Button>
        )}
      </div>
    </>
  );
};

export default GameCatalogUniverseExplorer;