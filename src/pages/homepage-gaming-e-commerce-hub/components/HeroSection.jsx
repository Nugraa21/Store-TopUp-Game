import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [particles, setParticles] = useState([]);

  // Generate animated particles
  useEffect(() => {
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 50; i++) {
        newParticles?.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 3 + 1,
          speed: Math.random() * 2 + 0.5,
          opacity: Math.random() * 0.5 + 0.2
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  const gameSuggestions = [
    { id: 1, name: "Genshin Impact", icon: "Zap", category: "RPG" },
    { id: 2, name: "PUBG Mobile", icon: "Target", category: "Battle Royale" },
    { id: 3, name: "Free Fire", icon: "Flame", category: "Battle Royale" },
    { id: 4, name: "Valorant", icon: "Crosshair", category: "FPS" },
    { id: 5, name: "Mobile Legends", icon: "Shield", category: "MOBA" },
    { id: 6, name: "Call of Duty Mobile", icon: "Rifle", category: "FPS" }
  ];

  const filteredSuggestions = gameSuggestions?.filter(game =>
    game?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    if (searchQuery?.trim()) {
      // Navigate to game catalog with search query
      window.location.href = `/game-catalog-universe-explorer?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-primary via-secondary to-primary overflow-hidden">
      {/* Animated Particles Background */}
      <div className="absolute inset-0">
        {particles?.map((particle) => (
          <div
            key={particle?.id}
            className="absolute rounded-full bg-accent animate-pulse"
            style={{
              left: `${particle?.x}%`,
              top: `${particle?.y}%`,
              width: `${particle?.size}px`,
              height: `${particle?.size}px`,
              opacity: particle?.opacity,
              animationDelay: `${particle?.id * 0.1}s`,
              animationDuration: `${particle?.speed}s`
            }}
          />
        ))}
      </div>
      {/* Neural Network Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-20">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#39FF14" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <line x1="10%" y1="20%" x2="90%" y2="80%" stroke="url(#lineGradient)" strokeWidth="1" className="neural-connection" />
        <line x1="20%" y1="60%" x2="80%" y2="30%" stroke="url(#lineGradient)" strokeWidth="1" className="neural-connection" />
        <line x1="30%" y1="10%" x2="70%" y2="90%" stroke="url(#lineGradient)" strokeWidth="1" className="neural-connection" />
      </svg>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="text-center">
          {/* Main Headline */}
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              <span className="text-holographic">Level Up</span>
              <br />
              <span className="text-white">Instantly</span>
            </h1>
            <p className="text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
              Your ultimate gaming destination for instant top-ups, premium currencies, and epic adventures. 
              <span className="text-accent font-semibold"> Join 500K+ gamers</span> who trust Nugra Store.
            </p>
          </div>

          {/* Search Bar with Suggestions */}
          <div className="max-w-2xl mx-auto mb-12 relative">
            <form onSubmit={handleSearchSubmit} className="relative">
              <div className="relative">
                <Icon 
                  name="Search" 
                  size={24} 
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-secondary" 
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e?.target?.value);
                    setShowSuggestions(e?.target?.value?.length > 0);
                  }}
                  onFocus={() => setShowSuggestions(searchQuery?.length > 0)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  placeholder="Search for your favorite games..."
                  className="w-full pl-12 pr-32 py-4 bg-surface border border-border rounded-xl text-white placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all duration-300 text-lg"
                />
                <Button
                  type="submit"
                  variant="default"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 gaming-glow-hover"
                >
                  <Icon name="Search" size={18} className="mr-2" />
                  Search
                </Button>
              </div>

              {/* Search Suggestions */}
              {showSuggestions && filteredSuggestions?.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-xl shadow-gaming z-50 glass-morphism">
                  <div className="py-2">
                    {filteredSuggestions?.slice(0, 6)?.map((game) => (
                      <Link
                        key={game?.id}
                        to={`/individual-game-page-top-up-command-center?game=${encodeURIComponent(game?.name)}`}
                        className="flex items-center space-x-3 px-4 py-3 hover:bg-surface/50 transition-colors duration-200 group"
                      >
                        <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center group-hover:bg-accent/30 transition-colors duration-200">
                          <Icon name={game?.icon} size={16} className="text-accent" />
                        </div>
                        <div className="flex-1 text-left">
                          <div className="text-white font-medium">{game?.name}</div>
                          <div className="text-text-secondary text-sm">{game?.category}</div>
                        </div>
                        <Icon name="ArrowRight" size={16} className="text-text-secondary group-hover:text-accent transition-colors duration-200" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link to="/game-catalog-universe-explorer">
              <Button variant="default" size="lg" className="gaming-glow-hover">
                <Icon name="Gamepad2" size={20} className="mr-2" />
                Explore Games
              </Button>
            </Link>
            <Link to="/user-dashboard-gaming-command-center">
              <Button variant="outline" size="lg">
                <Icon name="User" size={20} className="mr-2" />
                My Dashboard
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-text-secondary">
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={20} className="text-gaming-accent" />
              <span className="font-gaming text-sm">SSL Secured</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="CreditCard" size={20} className="text-gaming-accent" />
              <span className="font-gaming text-sm">PCI Compliant</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Users" size={20} className="text-gaming-accent" />
              <span className="font-gaming text-sm">500K+ Gamers</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Clock" size={20} className="text-gaming-accent" />
              <span className="font-gaming text-sm">Instant Delivery</span>
            </div>
          </div>
        </div>
      </div>
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent rounded-full flex justify-center">
          <div className="w-1 h-3 bg-accent rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;