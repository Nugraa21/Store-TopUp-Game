import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SearchBar = ({ onSearch, onSortChange, currentSort, className = '' }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showSortMenu, setShowSortMenu] = useState(false);
  const searchRef = useRef(null);
  const sortRef = useRef(null);

  // Mock search suggestions
  const searchSuggestions = [
    { type: 'game', name: 'Mobile Legends: Bang Bang', icon: 'Gamepad2' },
    { type: 'game', name: 'PUBG Mobile', icon: 'Gamepad2' },
    { type: 'game', name: 'Free Fire', icon: 'Gamepad2' },
    { type: 'developer', name: 'Riot Games', icon: 'Building' },
    { type: 'developer', name: 'Supercell', icon: 'Building' },
    { type: 'currency', name: 'Diamonds', icon: 'Gem' },
    { type: 'currency', name: 'V-Bucks', icon: 'Gem' },
    { type: 'currency', name: 'UC (Unknown Cash)', icon: 'Gem' }
  ];

  const sortOptions = [
    { value: 'popularity', label: 'Most Popular', icon: 'TrendingUp' },
    { value: 'alphabetical', label: 'A to Z', icon: 'ArrowUpAZ' },
    { value: 'newest', label: 'Newest First', icon: 'Clock' },
    { value: 'deals', label: 'Best Deals', icon: 'Percent' },
    { value: 'rating', label: 'Highest Rated', icon: 'Star' },
    { value: 'players', label: 'Most Players', icon: 'Users' }
  ];

  // Filter suggestions based on search query
  const filteredSuggestions = searchSuggestions?.filter(suggestion =>
    suggestion?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  )?.slice(0, 6);

  // Handle search input
  const handleSearchChange = (e) => {
    const value = e?.target?.value;
    setSearchQuery(value);
    setShowSuggestions(value?.length > 0);
    
    // Debounced search
    clearTimeout(window.searchTimeout);
    window.searchTimeout = setTimeout(() => {
      onSearch(value);
    }, 300);
  };

  // Handle search submission
  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    onSearch(searchQuery);
    setShowSuggestions(false);
  };

  // Handle suggestion click
  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion?.name);
    onSearch(suggestion?.name);
    setShowSuggestions(false);
  };

  // Handle sort change
  const handleSortChange = (sortValue) => {
    onSortChange(sortValue);
    setShowSortMenu(false);
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef?.current && !searchRef?.current?.contains(event?.target)) {
        setShowSuggestions(false);
      }
      if (sortRef?.current && !sortRef?.current?.contains(event?.target)) {
        setShowSortMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getSortLabel = () => {
    const option = sortOptions?.find(opt => opt?.value === currentSort);
    return option ? option?.label : 'Sort by';
  };

  const getSortIcon = () => {
    const option = sortOptions?.find(opt => opt?.value === currentSort);
    return option ? option?.icon : 'ArrowUpDown';
  };

  return (
    <div className={`flex flex-col lg:flex-row gap-4 ${className}`}>
      {/* Search Input */}
      <div className="relative flex-1" ref={searchRef}>
        <form onSubmit={handleSearchSubmit} className="relative">
          <div className="relative">
            <Icon 
              name="Search" 
              size={20} 
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-muted" 
            />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search games, developers, or currencies..."
              className="w-full pl-12 pr-12 py-3 bg-surface border border-border rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200"
            />
            {searchQuery && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => {
                  setSearchQuery('');
                  onSearch('');
                  setShowSuggestions(false);
                }}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8"
              >
                <Icon name="X" size={16} />
              </Button>
            )}
          </div>
        </form>

        {/* Search Suggestions */}
        {showSuggestions && filteredSuggestions?.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-lg shadow-gaming z-50 glass-morphism">
            <div className="py-2">
              <div className="px-4 py-2 text-xs text-text-muted uppercase tracking-wider border-b border-border">
                Suggestions
              </div>
              {filteredSuggestions?.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-surface/50 transition-colors duration-200"
                >
                  <Icon name={suggestion?.icon} size={16} className="text-accent" />
                  <div className="flex-1">
                    <span className="text-text-primary">{suggestion?.name}</span>
                    <span className="ml-2 text-xs text-text-muted capitalize">
                      {suggestion?.type}
                    </span>
                  </div>
                  <Icon name="ArrowUpRight" size={14} className="text-text-muted" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      {/* Sort Dropdown */}
      <div className="relative" ref={sortRef}>
        <Button
          variant="outline"
          onClick={() => setShowSortMenu(!showSortMenu)}
          className="w-full lg:w-auto justify-between lg:justify-center min-w-[180px]"
          iconName={getSortIcon()}
          iconPosition="left"
        >
          <span>{getSortLabel()}</span>
          <Icon 
            name={showSortMenu ? "ChevronUp" : "ChevronDown"} 
            size={16} 
            className="ml-2 lg:ml-0 lg:-mr-2" 
          />
        </Button>

        {showSortMenu && (
          <div className="absolute top-full right-0 mt-2 w-full lg:w-56 bg-popover border border-border rounded-lg shadow-gaming z-50 glass-morphism">
            <div className="py-2">
              <div className="px-4 py-2 text-xs text-text-muted uppercase tracking-wider border-b border-border">
                Sort Options
              </div>
              {sortOptions?.map((option) => (
                <button
                  key={option?.value}
                  onClick={() => handleSortChange(option?.value)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left transition-colors duration-200 ${
                    currentSort === option?.value
                      ? 'bg-accent/10 text-accent border-r-2 border-accent' :'hover:bg-surface/50 text-text-secondary'
                  }`}
                >
                  <Icon name={option?.icon} size={16} />
                  <span>{option?.label}</span>
                  {currentSort === option?.value && (
                    <Icon name="Check" size={14} className="ml-auto" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      {/* Quick Filters */}
      <div className="flex items-center space-x-2 lg:hidden">
        <Button variant="outline" size="sm" iconName="Filter">
          Filters
        </Button>
        <Button variant="outline" size="sm" iconName="LayoutGrid">
          View
        </Button>
      </div>
    </div>
  );
};

export default SearchBar;