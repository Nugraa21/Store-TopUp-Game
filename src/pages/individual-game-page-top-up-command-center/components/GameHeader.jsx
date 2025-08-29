import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const GameHeader = ({ game }) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-primary via-secondary to-surface rounded-2xl">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src={game?.backgroundImage}
          alt={`${game?.name} background`}
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-transparent"></div>
      </div>
      {/* Content */}
      <div className="relative z-10 p-8 lg:p-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8">
          {/* Game Icon */}
          <div className="flex-shrink-0">
            <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-2xl overflow-hidden gaming-glow border-2 border-accent/30">
              <Image
                src={game?.icon}
                alt={`${game?.name} icon`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Game Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl lg:text-4xl font-bold text-white">{game?.name}</h1>
              <div className="trust-badge">
                <Icon name="Shield" size={16} />
                <span>Verified</span>
              </div>
            </div>
            
            <p className="text-text-secondary text-lg mb-4 max-w-2xl">{game?.description}</p>
            
            <div className="flex flex-wrap items-center gap-6 mb-6">
              <div className="flex items-center gap-2">
                <Icon name="Users" size={18} className="text-accent" />
                <span className="text-white font-medium">{game?.playerCount} Players</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Star" size={18} className="text-gaming-accent" />
                <span className="text-white font-medium">{game?.rating}/5.0</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Zap" size={18} className="text-conversion-cta" />
                <span className="text-white font-medium">Instant Delivery</span>
              </div>
            </div>

            {/* Platform Tags */}
            <div className="flex flex-wrap gap-2">
              {game?.platforms?.map((platform) => (
                <span
                  key={platform}
                  className="px-3 py-1 bg-surface/50 text-text-secondary text-sm rounded-full border border-border"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex-shrink-0 flex flex-col gap-3">
            <Button variant="default" className="gaming-glow-hover">
              <Icon name="Zap" size={16} className="mr-2" />
              Quick Top-up
            </Button>
            <Button variant="outline">
              <Icon name="Heart" size={16} className="mr-2" />
              Add to Wishlist
            </Button>
          </div>
        </div>

        {/* Pricing Promise */}
        <div className="mt-8 p-4 bg-accent/10 border border-accent/20 rounded-lg">
          <div className="flex items-center gap-3">
            <Icon name="TrendingDown" size={20} className="text-accent" />
            <div>
              <h3 className="text-accent font-semibold">Nugra's Best Price Promise</h3>
              <p className="text-text-secondary text-sm">
                Find a lower price? We'll match it and give you 5% extra credits!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameHeader;