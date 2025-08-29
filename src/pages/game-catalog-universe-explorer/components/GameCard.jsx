import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const GameCard = ({ game, onAddToWishlist, onQuickBuy }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const formatPlayerCount = (count) => {
    if (count >= 1000000) {
      return `${(count / 1000000)?.toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000)?.toFixed(0)}K`;
    }
    return count?.toString();
  };

  const getPopularityColor = (level) => {
    switch (level) {
      case 'trending':
        return 'bg-gaming-accent text-primary';
      case 'popular':
        return 'bg-accent text-accent-foreground';
      case 'rising':
        return 'bg-conversion-cta text-conversion-cta-foreground';
      default:
        return 'bg-surface text-text-secondary';
    }
  };

  return (
    <div 
      className="gaming-card gaming-card-hover relative overflow-hidden group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Game Image */}
      <div className="relative h-48 overflow-hidden rounded-t-lg">
        <Image
          src={game?.image}
          alt={game?.name}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Loading skeleton */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-surface animate-pulse flex items-center justify-center">
            <Icon name="Image" size={32} className="text-text-muted" />
          </div>
        )}

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Quick action buttons */}
        <div className={`absolute top-3 right-3 flex flex-col space-y-2 transition-all duration-300 ${
          isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
        }`}>
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e?.preventDefault();
              onAddToWishlist(game?.id);
            }}
            className="bg-background/80 backdrop-blur-sm hover:bg-background/90 w-8 h-8"
          >
            <Icon name="Heart" size={16} className="text-text-secondary hover:text-error" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e?.preventDefault();
              onQuickBuy(game?.id);
            }}
            className="bg-background/80 backdrop-blur-sm hover:bg-background/90 w-8 h-8"
          >
            <Icon name="Zap" size={16} className="text-text-secondary hover:text-accent" />
          </Button>
        </div>

        {/* Popularity badge */}
        {game?.popularity && (
          <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-bold ${getPopularityColor(game?.popularity)}`}>
            {game?.popularity?.toUpperCase()}
          </div>
        )}

        {/* Discount badge */}
        {game?.discount && (
          <div className="absolute bottom-3 left-3 bg-error text-error-foreground px-2 py-1 rounded-full text-xs font-bold">
            -{game?.discount}% OFF
          </div>
        )}
      </div>
      {/* Card Content */}
      <div className="p-4">
        {/* Game Title and Developer */}
        <div className="mb-3">
          <Link 
            to="/individual-game-page-top-up-command-center"
            className="block group-hover:text-accent transition-colors duration-200"
          >
            <h3 className="font-semibold text-lg text-text-primary mb-1 line-clamp-1">
              {game?.name}
            </h3>
          </Link>
          <p className="text-sm text-text-secondary">{game?.developer}</p>
        </div>

        {/* Game Stats */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Icon name="Users" size={14} className="text-text-muted" />
              <span className="text-sm text-text-secondary font-gaming">
                {formatPlayerCount(game?.playerCount)}
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Star" size={14} className="text-conversion-cta fill-current" />
              <span className="text-sm text-text-secondary">
                {game?.rating}
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-gaming-accent rounded-full animate-pulse-glow"></div>
            <span className="text-xs text-text-muted font-gaming">LIVE</span>
          </div>
        </div>

        {/* Top-up denominations */}
        <div className="mb-4">
          <p className="text-xs text-text-muted uppercase tracking-wider mb-2">
            Available Top-ups
          </p>
          <div className="flex flex-wrap gap-1">
            {game?.topUpDenominations?.slice(0, 3)?.map((amount, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-surface text-text-secondary text-xs rounded border border-border"
              >
                ${amount}
              </span>
            ))}
            {game?.topUpDenominations?.length > 3 && (
              <span className="px-2 py-1 bg-surface text-text-muted text-xs rounded border border-border">
                +{game?.topUpDenominations?.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-1 mb-4">
          {game?.categories?.slice(0, 2)?.map((category, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full border border-accent/20"
            >
              {category}
            </span>
          ))}
        </div>

        {/* Action Button */}
        <Link to="/individual-game-page-top-up-command-center">
          <Button
            variant="default"
            fullWidth
            className="gaming-glow-hover"
            iconName="ArrowRight"
            iconPosition="right"
          >
            View Top-ups
          </Button>
        </Link>
      </div>
      {/* Neural connection effect */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
};

export default GameCard;