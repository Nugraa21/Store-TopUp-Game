import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NewGamesCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const newGames = [
    {
      id: 1,
      name: "Honkai: Star Rail",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
      category: "Turn-Based RPG",
      rating: 4.9,
      releaseDate: "2024-01-15",
      description: "Embark on a galactic adventure across the universe in this stunning turn-based RPG with breathtaking visuals and epic storylines.",
      topUpCurrency: "Stellar Jade",
      startingPrice: "$0.99",
      features: ["Cross-platform", "Turn-based combat", "Stunning graphics", "Epic storyline"],
      isNew: true,
      badge: "NEW"
    },
    {
      id: 2,
      name: "Wuthering Waves",
      image: "https://images.pexels.com/photos/3945313/pexels-photo-3945313.jpeg?w=600&h=400&fit=crop",
      category: "Action RPG",
      rating: 4.7,
      releaseDate: "2024-02-20",
      description: "Experience next-generation action combat in an open-world post-apocalyptic setting with incredible freedom and exploration.",
      topUpCurrency: "Lunite",
      startingPrice: "$0.99",
      features: ["Open world", "Action combat", "Character collection", "Co-op mode"],
      isNew: true,
      badge: "HOT"
    },
    {
      id: 3,
      name: "Zenless Zone Zero",
      image: "https://images.pixabay.com/photo/2020/11/24/11/36/cyberpunk-5772296_1280.jpg?w=600&h=400&fit=crop",
      category: "Urban Fantasy",
      rating: 4.8,
      releaseDate: "2024-03-10",
      description: "Dive into a modern urban fantasy world filled with mystery, action, and unforgettable characters in this stylish adventure.",
      topUpCurrency: "Polychrome",
      startingPrice: "$0.99",
      features: ["Urban setting", "Stylish combat", "Mystery story", "Unique characters"],
      isNew: true,
      badge: "TRENDING"
    },
    {
      id: 4,
      name: "Tower of Fantasy",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600&h=400&fit=crop",
      category: "Sci-Fi MMORPG",
      rating: 4.6,
      releaseDate: "2024-01-28",
      description: "Explore a vast sci-fi world with friends in this immersive MMORPG featuring advanced character customization and epic battles.",
      topUpCurrency: "Dark Crystals",
      startingPrice: "$0.99",
      features: ["MMORPG", "Sci-fi world", "Character customization", "Guild system"],
      isNew: true,
      badge: "POPULAR"
    },
    {
      id: 5,
      name: "Arknights: Endfield",
      image: "https://images.pexels.com/photos/3945320/pexels-photo-3945320.jpeg?w=600&h=400&fit=crop",
      category: "Strategy RPG",
      rating: 4.5,
      releaseDate: "2024-02-14",
      description: "Command your squad in tactical battles across diverse terrains in this strategic RPG with deep gameplay mechanics.",
      topUpCurrency: "Originium Prime",
      startingPrice: "$0.99",
      features: ["Strategy gameplay", "Squad management", "Tactical combat", "Resource management"],
      isNew: true,
      badge: "STRATEGY"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % newGames?.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + newGames?.length) % newGames?.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  const getBadgeColor = (badge) => {
    switch (badge) {
      case 'NEW': return 'bg-gaming-accent text-primary';
      case 'HOT': return 'bg-red-500 text-white';
      case 'TRENDING': return 'bg-conversion-cta text-conversion-cta-foreground';
      case 'POPULAR': return 'bg-purple-500 text-white';
      case 'STRATEGY': return 'bg-blue-500 text-white';
      default: return 'bg-accent text-accent-foreground';
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-background via-secondary to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Icon name="Sparkles" size={24} className="text-gaming-accent" />
            <h2 className="text-3xl md:text-4xl font-bold text-white">New Games</h2>
            <Icon name="Sparkles" size={24} className="text-gaming-accent" />
          </div>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Discover the latest gaming sensations and be among the first to experience 
            <span className="text-accent font-semibold"> next-generation gameplay</span>
          </p>
        </div>

        {/* Carousel Container */}
        <div 
          className="relative overflow-hidden rounded-2xl"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Main Carousel */}
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {newGames?.map((game) => (
              <div key={game?.id} className="w-full flex-shrink-0">
                <div className="gaming-card overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                    {/* Game Image */}
                    <div className="relative overflow-hidden">
                      <Image
                        src={game?.image}
                        alt={game?.name}
                        className="w-full h-80 lg:h-96 object-cover"
                      />
                      
                      {/* Overlay Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-transparent to-transparent lg:bg-gradient-to-t lg:from-primary/80 lg:via-transparent lg:to-transparent"></div>
                      
                      {/* Badge */}
                      <div className="absolute top-6 left-6">
                        <div className={`px-3 py-1.5 rounded-full text-sm font-bold ${getBadgeColor(game?.badge)}`}>
                          {game?.badge}
                        </div>
                      </div>

                      {/* Rating */}
                      <div className="absolute top-6 right-6">
                        <div className="bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center space-x-1">
                          <Icon name="Star" size={14} className="text-conversion-cta fill-current" />
                          <span className="text-sm font-semibold text-white">{game?.rating}</span>
                        </div>
                      </div>
                    </div>

                    {/* Game Info */}
                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                      <div className="mb-4">
                        <div className="text-sm text-accent font-semibold mb-2 uppercase tracking-wider">
                          {game?.category}
                        </div>
                        <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                          {game?.name}
                        </h3>
                        <p className="text-text-secondary text-lg leading-relaxed mb-6">
                          {game?.description}
                        </p>
                      </div>

                      {/* Features */}
                      <div className="mb-6">
                        <div className="flex flex-wrap gap-2">
                          {game?.features?.map((feature, index) => (
                            <span
                              key={index}
                              className="bg-surface px-3 py-1 rounded-full text-sm text-text-secondary border border-border"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Top-up Info */}
                      <div className="mb-8">
                        <div className="flex items-center space-x-4 text-sm text-text-secondary mb-2">
                          <div className="flex items-center space-x-1">
                            <Icon name="Coins" size={16} className="text-conversion-cta" />
                            <span>Currency: {game?.topUpCurrency}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Icon name="DollarSign" size={16} className="text-gaming-accent" />
                            <span>Starting from {game?.startingPrice}</span>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-col sm:flex-row gap-4">
                        <Link to={`/individual-game-page-top-up-command-center?game=${encodeURIComponent(game?.name)}`}>
                          <Button variant="default" size="lg" className="gaming-glow-hover w-full sm:w-auto">
                            <Icon name="Zap" size={18} className="mr-2" />
                            Start Playing
                          </Button>
                        </Link>
                        <Button variant="outline" size="lg" className="w-full sm:w-auto">
                          <Icon name="Info" size={18} className="mr-2" />
                          Learn More
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-background/80 backdrop-blur-sm border border-border rounded-full flex items-center justify-center text-white hover:bg-accent hover:text-accent-foreground transition-all duration-300 z-10"
          >
            <Icon name="ChevronLeft" size={20} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-background/80 backdrop-blur-sm border border-border rounded-full flex items-center justify-center text-white hover:bg-accent hover:text-accent-foreground transition-all duration-300 z-10"
          >
            <Icon name="ChevronRight" size={20} />
          </button>
        </div>

        {/* Carousel Indicators */}
        <div className="flex items-center justify-center space-x-3 mt-8">
          {newGames?.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'bg-accent scale-125' :'bg-border hover:bg-text-secondary'
              }`}
            />
          ))}
        </div>

        {/* Auto-play Indicator */}
        <div className="flex items-center justify-center mt-4">
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <div className={`w-2 h-2 rounded-full ${isAutoPlaying ? 'bg-gaming-accent animate-pulse-glow' : 'bg-border'}`}></div>
            <span className="font-gaming">
              {isAutoPlaying ? 'Auto-playing' : 'Paused'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewGamesCarousel;