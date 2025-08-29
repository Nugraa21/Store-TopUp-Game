import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RecentlyViewed = ({ games, onClearHistory, className = '' }) => {
  if (!games || games?.length === 0) {
    return null;
  }

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Icon name="History" size={20} className="text-accent" />
          <h3 className="font-semibold text-text-primary">Recently Viewed</h3>
          <div className="w-5 h-5 bg-surface text-text-muted rounded-full flex items-center justify-center text-xs font-gaming">
            {games?.length}
          </div>
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearHistory}
          className="text-text-muted hover:text-error"
          iconName="Trash2"
          iconPosition="left"
        >
          Clear
        </Button>
      </div>
      {/* Games Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
        {games?.map((game) => (
          <Link
            key={game?.id}
            to="/individual-game-page-top-up-command-center"
            className="group block"
          >
            <div className="relative overflow-hidden rounded-lg border border-border hover:border-accent/50 transition-all duration-300 gaming-card-hover">
              {/* Game Image */}
              <div className="relative h-20 overflow-hidden">
                <Image
                  src={game?.image}
                  alt={game?.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Quick action */}
                <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-6 h-6 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <Icon name="ArrowUpRight" size={12} className="text-accent" />
                  </div>
                </div>
              </div>

              {/* Game Info */}
              <div className="p-2">
                <h4 className="font-medium text-sm text-text-primary line-clamp-1 group-hover:text-accent transition-colors duration-200">
                  {game?.name}
                </h4>
                <p className="text-xs text-text-muted mt-1">
                  {game?.developer}
                </p>
                
                {/* Last viewed time */}
                <div className="flex items-center space-x-1 mt-2">
                  <Icon name="Clock" size={10} className="text-text-muted" />
                  <span className="text-xs text-text-muted font-gaming">
                    {game?.lastViewed}
                  </span>
                </div>
              </div>

              {/* Neural connection effect */}
              <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </Link>
        ))}
      </div>
      {/* View All Link */}
      {games?.length >= 6 && (
        <div className="mt-4 text-center">
          <Button
            variant="ghost"
            size="sm"
            className="text-accent hover:text-accent/80"
            iconName="ArrowRight"
            iconPosition="right"
          >
            View All History
          </Button>
        </div>
      )}
    </div>
  );
};

export default RecentlyViewed;