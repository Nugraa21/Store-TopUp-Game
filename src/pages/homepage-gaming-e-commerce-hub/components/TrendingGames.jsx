import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TrendingGames = () => {
  const trendingGames = [
    {
      id: 1,
      name: "Genshin Impact",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop",
      category: "RPG",
      rating: 4.8,
      players: "50M+",
      topUpOptions: [
        { amount: "60 Genesis Crystals", price: "$0.99", popular: false },
        { amount: "300 Genesis Crystals", price: "$4.99", popular: true },
        { amount: "980 Genesis Crystals", price: "$14.99", popular: false }
      ],
      discount: "20% OFF",
      isHot: true
    },
    {
      id: 2,
      name: "PUBG Mobile",
      image: "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?w=400&h=300&fit=crop",
      category: "Battle Royale",
      rating: 4.6,
      players: "100M+",
      topUpOptions: [
        { amount: "60 UC", price: "$0.99", popular: false },
        { amount: "325 UC", price: "$4.99", popular: true },
        { amount: "660 UC", price: "$9.99", popular: false }
      ],
      discount: "15% OFF",
      isHot: true
    },
    {
      id: 3,
      name: "Free Fire",
      image: "https://images.pixabay.com/photo/2020/05/25/17/21/link-5219567_1280.jpg?w=400&h=300&fit=crop",
      category: "Battle Royale",
      rating: 4.5,
      players: "80M+",
      topUpOptions: [
        { amount: "100 Diamonds", price: "$0.99", popular: false },
        { amount: "520 Diamonds", price: "$4.99", popular: true },
        { amount: "1080 Diamonds", price: "$9.99", popular: false }
      ],
      discount: "25% OFF",
      isHot: false
    },
    {
      id: 4,
      name: "Valorant",
      image: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&h=300&fit=crop",
      category: "FPS",
      rating: 4.7,
      players: "30M+",
      topUpOptions: [
        { amount: "475 VP", price: "$4.99", popular: false },
        { amount: "1000 VP", price: "$9.99", popular: true },
        { amount: "2050 VP", price: "$19.99", popular: false }
      ],
      discount: "10% OFF",
      isHot: true
    },
    {
      id: 5,
      name: "Mobile Legends",
      image: "https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?w=400&h=300&fit=crop",
      category: "MOBA",
      rating: 4.4,
      players: "75M+",
      topUpOptions: [
        { amount: "86 Diamonds", price: "$0.99", popular: false },
        { amount: "172 Diamonds", price: "$1.99", popular: true },
        { amount: "429 Diamonds", price: "$4.99", popular: false }
      ],
      discount: "30% OFF",
      isHot: false
    },
    {
      id: 6,
      name: "Call of Duty Mobile",
      image: "https://images.pixabay.com/photo/2021/01/04/06/21/soldier-5887304_1280.jpg?w=400&h=300&fit=crop",
      category: "FPS",
      rating: 4.6,
      players: "40M+",
      topUpOptions: [
        { amount: "80 CP", price: "$0.99", popular: false },
        { amount: "400 CP", price: "$4.99", popular: true },
        { amount: "800 CP", price: "$9.99", popular: false }
      ],
      discount: "18% OFF",
      isHot: true
    }
  ];

  const GameCard = ({ game }) => (
    <div className="gaming-card p-6 gaming-card-hover group relative overflow-hidden">
      {/* Hot Badge */}
      {game?.isHot && (
        <div className="absolute top-4 left-4 z-10">
          <div className="bg-gaming-accent text-primary px-2 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
            <Icon name="Flame" size={12} />
            <span>HOT</span>
          </div>
        </div>
      )}

      {/* Discount Badge */}
      <div className="absolute top-4 right-4 z-10">
        <div className="bg-conversion-cta text-conversion-cta-foreground px-2 py-1 rounded-full text-xs font-bold">
          {game?.discount}
        </div>
      </div>

      {/* Game Image */}
      <div className="relative mb-4 overflow-hidden rounded-lg">
        <Image
          src={game?.image}
          alt={game?.name}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Quick Action Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Link to={`/individual-game-page-top-up-command-center?game=${encodeURIComponent(game?.name)}`}>
            <Button variant="default" size="sm" className="gaming-glow">
              <Icon name="Zap" size={16} className="mr-2" />
              Quick Top-Up
            </Button>
          </Link>
        </div>
      </div>

      {/* Game Info */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-white group-hover:text-accent transition-colors duration-300">
            {game?.name}
          </h3>
          <div className="flex items-center space-x-1">
            <Icon name="Star" size={14} className="text-conversion-cta fill-current" />
            <span className="text-sm text-text-secondary">{game?.rating}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between text-sm text-text-secondary mb-3">
          <span className="bg-surface px-2 py-1 rounded-full">{game?.category}</span>
          <span className="flex items-center space-x-1">
            <Icon name="Users" size={12} />
            <span>{game?.players}</span>
          </span>
        </div>
      </div>

      {/* Top-Up Options */}
      <div className="space-y-2">
        {game?.topUpOptions?.map((option, index) => (
          <div
            key={index}
            className={`flex items-center justify-between p-2 rounded-lg border transition-all duration-200 ${
              option?.popular
                ? 'border-accent bg-accent/10 ring-1 ring-accent/20' :'border-border bg-surface/50 hover:bg-surface'
            }`}
          >
            <div className="flex items-center space-x-2">
              {option?.popular && (
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse-glow"></div>
              )}
              <span className="text-sm font-medium text-white">{option?.amount}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-bold text-accent">{option?.price}</span>
              {option?.popular && (
                <span className="text-xs bg-accent text-accent-foreground px-1.5 py-0.5 rounded-full font-bold">
                  POPULAR
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Action Button */}
      <div className="mt-4">
        <Link to={`/individual-game-page-top-up-command-center?game=${encodeURIComponent(game?.name)}`}>
          <Button variant="outline" fullWidth className="group-hover:border-accent group-hover:text-accent">
            <Icon name="ShoppingCart" size={16} className="mr-2" />
            View All Options
          </Button>
        </Link>
      </div>
    </div>
  );

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Icon name="TrendingUp" size={24} className="text-accent" />
            <h2 className="text-3xl md:text-4xl font-bold text-white">Trending Games</h2>
          </div>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Discover the most popular games and grab exclusive deals on instant top-ups. 
            <span className="text-accent font-semibold"> Limited time offers!</span>
          </p>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {trendingGames?.map((game) => (
            <GameCard key={game?.id} game={game} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link to="/game-catalog-universe-explorer">
            <Button variant="default" size="lg" className="gaming-glow-hover">
              <Icon name="Grid3X3" size={20} className="mr-2" />
              View All Games
              <Icon name="ArrowRight" size={20} className="ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TrendingGames;