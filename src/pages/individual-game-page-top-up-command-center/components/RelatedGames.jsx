import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RelatedGames = () => {
  const relatedGames = [
    {
      id: 1,
      name: 'PUBG Mobile',
      category: 'Battle Royale',
      icon: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100&h=100&fit=crop',
      backgroundImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=200&fit=crop',
      rating: 4.8,
      playerCount: '1.2B+',
      currency: 'UC',
      minPrice: 0.99,
      maxPrice: 99.99,
      isPopular: true,
      discount: 15
    },
    {
      id: 2,
      name: 'Free Fire',
      category: 'Battle Royale',
      icon: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=100&h=100&fit=crop',
      backgroundImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=200&fit=crop',
      rating: 4.6,
      playerCount: '800M+',
      currency: 'Diamonds',
      minPrice: 1.99,
      maxPrice: 79.99,
      isPopular: false,
      discount: 0
    },
    {
      id: 3,
      name: 'Mobile Legends',
      category: 'MOBA',
      icon: 'https://images.unsplash.com/photo-1556438064-2d7646166914?w=100&h=100&fit=crop',
      backgroundImage: 'https://images.unsplash.com/photo-1556438064-2d7646166914?w=400&h=200&fit=crop',
      rating: 4.7,
      playerCount: '500M+',
      currency: 'Diamonds',
      minPrice: 2.99,
      maxPrice: 89.99,
      isPopular: true,
      discount: 10
    },
    {
      id: 4,
      name: 'Genshin Impact',
      category: 'RPG',
      icon: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=100&h=100&fit=crop',
      backgroundImage: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&h=200&fit=crop',
      rating: 4.9,
      playerCount: '300M+',
      currency: 'Genesis Crystals',
      minPrice: 4.99,
      maxPrice: 199.99,
      isPopular: true,
      discount: 20
    },
    {
      id: 5,
      name: 'Call of Duty Mobile',
      category: 'FPS',
      icon: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100&h=100&fit=crop',
      backgroundImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=200&fit=crop',
      rating: 4.5,
      playerCount: '650M+',
      currency: 'CP',
      minPrice: 0.99,
      maxPrice: 99.99,
      isPopular: false,
      discount: 5
    },
    {
      id: 6,
      name: 'Clash of Clans',
      category: 'Strategy',
      icon: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=100&h=100&fit=crop',
      backgroundImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=200&fit=crop',
      rating: 4.4,
      playerCount: '400M+',
      currency: 'Gems',
      minPrice: 4.99,
      maxPrice: 99.99,
      isPopular: false,
      discount: 0
    }
  ];

  const categories = [
    { id: 'battle-royale', name: 'Battle Royale', icon: 'Target', count: 12 },
    { id: 'moba', name: 'MOBA', icon: 'Swords', count: 8 },
    { id: 'rpg', name: 'RPG', icon: 'Shield', count: 15 },
    { id: 'fps', name: 'FPS', icon: 'Crosshair', count: 10 },
    { id: 'strategy', name: 'Strategy', icon: 'Crown', count: 6 },
    { id: 'racing', name: 'Racing', icon: 'Car', count: 4 }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Related Games</h2>
        <Link to="/game-catalog-universe-explorer">
          <Button variant="outline" size="sm">
            <Icon name="Grid" size={16} className="mr-2" />
            View All Games
          </Button>
        </Link>
      </div>
      {/* Game Categories */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {categories?.map((category) => (
          <Link
            key={category?.id}
            to="/game-catalog-universe-explorer"
            className="p-4 bg-card border border-border rounded-lg hover:border-accent/50 transition-all duration-300 group text-center"
          >
            <div className="w-12 h-12 mx-auto mb-3 bg-accent/20 rounded-lg flex items-center justify-center group-hover:bg-accent/30 transition-colors">
              <Icon name={category?.icon} size={20} className="text-accent" />
            </div>
            <h3 className="text-white font-medium text-sm mb-1">{category?.name}</h3>
            <p className="text-text-secondary text-xs">{category?.count} games</p>
          </Link>
        ))}
      </div>
      {/* Related Games Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {relatedGames?.map((game) => (
          <Link
            key={game?.id}
            to="/individual-game-page-top-up-command-center"
            className="group"
          >
            <div className="bg-card border border-border rounded-xl overflow-hidden gaming-card-hover">
              {/* Game Header */}
              <div className="relative h-32 overflow-hidden">
                <Image
                  src={game?.backgroundImage}
                  alt={`${game?.name} background`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                  {game?.isPopular && (
                    <span className="px-2 py-1 bg-gaming-accent text-primary text-xs font-bold rounded-full">
                      POPULAR
                    </span>
                  )}
                  {game?.discount > 0 && (
                    <span className="px-2 py-1 bg-conversion-cta text-conversion-cta-foreground text-xs font-bold rounded-full">
                      -{game?.discount}%
                    </span>
                  )}
                </div>

                {/* Game Icon */}
                <div className="absolute bottom-3 left-3 w-12 h-12 rounded-lg overflow-hidden border-2 border-white/20">
                  <Image
                    src={game?.icon}
                    alt={`${game?.name} icon`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Game Info */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-semibold text-lg truncate">{game?.name}</h3>
                    <p className="text-text-secondary text-sm">{game?.category}</p>
                  </div>
                  <div className="flex items-center gap-1 ml-2">
                    <Icon name="Star" size={14} className="text-gaming-accent fill-current" />
                    <span className="text-white text-sm font-medium">{game?.rating}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-3 text-sm text-text-secondary">
                  <div className="flex items-center gap-1">
                    <Icon name="Users" size={14} />
                    <span>{game?.playerCount}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Icon name="Coins" size={14} />
                    <span>{game?.currency}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <span className="text-text-secondary">From </span>
                    <span className="text-white font-semibold">${game?.minPrice}</span>
                    <span className="text-text-secondary"> to </span>
                    <span className="text-white font-semibold">${game?.maxPrice}</span>
                  </div>
                  <Button variant="ghost" size="sm" className="text-accent hover:text-accent">
                    <Icon name="ArrowRight" size={16} />
                  </Button>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
      {/* Promotional Banner */}
      <div className="p-6 bg-gradient-to-r from-accent/20 via-gaming-accent/20 to-conversion-cta/20 border border-accent/30 rounded-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-accent/30 rounded-full flex items-center justify-center">
              <Icon name="Gift" size={32} className="text-accent" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Multi-Game Bundle Deals</h3>
              <p className="text-text-secondary">
                Buy top-ups for 3+ different games and get 15% off your entire order!
              </p>
            </div>
          </div>
          <Button variant="default" className="gaming-glow-hover">
            <Icon name="ShoppingCart" size={16} className="mr-2" />
            Explore Bundles
          </Button>
        </div>
      </div>
      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-surface rounded-lg text-center">
          <div className="text-2xl font-bold text-gaming-accent mb-1">150+</div>
          <div className="text-text-secondary text-sm">Games Available</div>
        </div>
        <div className="p-4 bg-surface rounded-lg text-center">
          <div className="text-2xl font-bold text-gaming-accent mb-1">24/7</div>
          <div className="text-text-secondary text-sm">Instant Delivery</div>
        </div>
        <div className="p-4 bg-surface rounded-lg text-center">
          <div className="text-2xl font-bold text-gaming-accent mb-1">2.1M+</div>
          <div className="text-text-secondary text-sm">Happy Gamers</div>
        </div>
        <div className="p-4 bg-surface rounded-lg text-center">
          <div className="text-2xl font-bold text-gaming-accent mb-1">99.97%</div>
          <div className="text-text-secondary text-sm">Success Rate</div>
        </div>
      </div>
    </div>
  );
};

export default RelatedGames;