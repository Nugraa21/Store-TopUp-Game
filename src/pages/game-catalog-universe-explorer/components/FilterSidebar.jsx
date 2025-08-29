import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ 
  filters, 
  onFilterChange, 
  onClearFilters, 
  isOpen, 
  onToggle,
  className = '' 
}) => {
  const [expandedSections, setExpandedSections] = useState({
    platform: true,
    genre: true,
    popularity: true,
    payment: false,
    region: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev?.[section]
    }));
  };

  const handleFilterChange = (category, value, checked) => {
    const currentValues = filters?.[category] || [];
    const newValues = checked 
      ? [...currentValues, value]
      : currentValues?.filter(v => v !== value);
    
    onFilterChange(category, newValues);
  };

  const getActiveFilterCount = () => {
    return Object.values(filters)?.reduce((count, filterArray) => {
      return count + (Array.isArray(filterArray) ? filterArray?.length : 0);
    }, 0);
  };

  const filterSections = [
    {
      id: 'platform',
      title: 'Platform',
      icon: 'Monitor',
      options: [
        { value: 'mobile', label: 'Mobile Games', count: 245 },
        { value: 'pc', label: 'PC Games', count: 189 },
        { value: 'console', label: 'Console Games', count: 156 },
        { value: 'web', label: 'Web Games', count: 78 }
      ]
    },
    {
      id: 'genre',
      title: 'Genre',
      icon: 'Gamepad2',
      options: [
        { value: 'moba', label: 'MOBA', count: 45 },
        { value: 'rpg', label: 'RPG', count: 89 },
        { value: 'battle-royale', label: 'Battle Royale', count: 23 },
        { value: 'strategy', label: 'Strategy', count: 67 },
        { value: 'fps', label: 'FPS', count: 34 },
        { value: 'mmorpg', label: 'MMORPG', count: 56 },
        { value: 'casual', label: 'Casual', count: 123 },
        { value: 'racing', label: 'Racing', count: 29 }
      ]
    },
    {
      id: 'popularity',
      title: 'Popularity',
      icon: 'TrendingUp',
      options: [
        { value: 'trending', label: 'Trending Now', count: 12 },
        { value: 'popular', label: 'Most Popular', count: 34 },
        { value: 'rising', label: 'Rising Stars', count: 18 },
        { value: 'new', label: 'New Releases', count: 25 }
      ]
    },
    {
      id: 'payment',
      title: 'Payment Methods',
      icon: 'CreditCard',
      options: [
        { value: 'card', label: 'Credit/Debit Card', count: 668 },
        { value: 'paypal', label: 'PayPal', count: 645 },
        { value: 'crypto', label: 'Cryptocurrency', count: 234 },
        { value: 'wallet', label: 'Digital Wallet', count: 456 },
        { value: 'bank', label: 'Bank Transfer', count: 389 }
      ]
    },
    {
      id: 'region',
      title: 'Regional Availability',
      icon: 'Globe',
      options: [
        { value: 'global', label: 'Global', count: 456 },
        { value: 'na', label: 'North America', count: 234 },
        { value: 'eu', label: 'Europe', count: 189 },
        { value: 'asia', label: 'Asia Pacific', count: 345 },
        { value: 'sea', label: 'Southeast Asia', count: 167 }
      ]
    }
  ];

  const FilterSection = ({ section }) => (
    <div className="border-b border-border last:border-b-0">
      <button
        onClick={() => toggleSection(section?.id)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-surface/50 transition-colors duration-200"
      >
        <div className="flex items-center space-x-3">
          <Icon name={section?.icon} size={18} className="text-accent" />
          <span className="font-medium text-text-primary">{section?.title}</span>
        </div>
        <Icon 
          name={expandedSections?.[section?.id] ? "ChevronUp" : "ChevronDown"} 
          size={16} 
          className="text-text-muted transition-transform duration-200" 
        />
      </button>
      
      {expandedSections?.[section?.id] && (
        <div className="px-4 pb-4 space-y-2">
          {section?.options?.map((option) => (
            <div key={option?.value} className="flex items-center justify-between">
              <Checkbox
                label={option?.label}
                checked={filters?.[section?.id]?.includes(option?.value) || false}
                onChange={(e) => handleFilterChange(section?.id, option?.value, e?.target?.checked)}
                className="flex-1"
              />
              <span className="text-xs text-text-muted font-gaming ml-2">
                {option?.count}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-primary/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      {/* Sidebar */}
      <div className={`
        fixed lg:sticky top-0 left-0 h-screen lg:h-auto w-80 lg:w-full
        bg-card border-r border-border lg:border-r-0 lg:border border-border lg:rounded-lg
        transform transition-transform duration-300 ease-in-out z-50 lg:z-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        ${className}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center space-x-3">
            <Icon name="Filter" size={20} className="text-accent" />
            <h2 className="font-semibold text-text-primary">Filters</h2>
            {getActiveFilterCount() > 0 && (
              <div className="w-5 h-5 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-xs font-bold">
                {getActiveFilterCount()}
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            {getActiveFilterCount() > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearFilters}
                className="text-text-muted hover:text-error"
              >
                Clear All
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggle}
              className="lg:hidden"
            >
              <Icon name="X" size={18} />
            </Button>
          </div>
        </div>

        {/* Filter Sections */}
        <div className="overflow-y-auto h-full lg:h-auto">
          {filterSections?.map((section) => (
            <FilterSection key={section?.id} section={section} />
          ))}
          
          {/* Quick Actions */}
          <div className="p-4 border-t border-border bg-surface/30">
            <div className="space-y-2">
              <Button
                variant="outline"
                size="sm"
                fullWidth
                iconName="Bookmark"
                iconPosition="left"
              >
                Save Filter Set
              </Button>
              <Button
                variant="ghost"
                size="sm"
                fullWidth
                iconName="RotateCcw"
                iconPosition="left"
                onClick={onClearFilters}
              >
                Reset to Default
              </Button>
            </div>
          </div>
        </div>

        {/* Neural connection lines */}
        <svg className="absolute top-0 right-0 w-px h-full overflow-visible">
          <line 
            x1="0" 
            y1="0" 
            x2="0" 
            y2="100%" 
            className="neural-connection opacity-20"
          />
        </svg>
      </div>
    </>
  );
};

export default FilterSidebar;