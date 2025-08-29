import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const GamingProfile = () => {
  const favoriteGames = [
    {
      id: 1,
      name: "Valorant",
      icon: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=64&h=64&fit=crop&crop=center",
      totalSpent: "$127.50",
      lastPurchase: "2 days ago",
      category: "FPS"
    },
    {
      id: 2,
      name: "Mobile Legends",
      icon: "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?w=64&h=64&fit=crop&crop=center",
      totalSpent: "$89.99",
      lastPurchase: "1 week ago",
      category: "MOBA"
    },
    {
      id: 3,
      name: "PUBG Mobile",
      icon: "https://images.pixabay.com/photo/2018/05/08/21/29/cyber-3384242_1280.jpg?w=64&h=64&fit=crop&crop=center",
      totalSpent: "$156.75",
      lastPurchase: "3 days ago",
      category: "Battle Royale"
    }
  ];

  const recommendations = [
    {
      id: 1,
      name: "Free Fire",
      icon: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=64&h=64&fit=crop&crop=center",
      reason: "Popular among PUBG players",
      category: "Battle Royale",
      rating: 4.5
    },
    {
      id: 2,
      name: "Call of Duty Mobile",
      icon: "https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?w=64&h=64&fit=crop&crop=center",
      reason: "Similar to Valorant gameplay",
      category: "FPS",
      rating: 4.7
    }
  ];

  const preferences = [
    { label: "Favorite Genre", value: "Battle Royale", icon: "Target" },
    { label: "Platform", value: "Mobile & PC", icon: "Smartphone" },
    { label: "Spending Range", value: "$5 - $20", icon: "DollarSign" },
    { label: "Play Style", value: "Competitive", icon: "Trophy" }
  ];

  return (
    <div className="space-y-6">
      {/* Gaming Preferences */}
      <div className="gaming-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-text-primary">Gaming Profile</h2>
          <Button variant="ghost" size="sm">
            <Icon name="Edit" size={16} className="mr-2" />
            Edit Profile
          </Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {preferences?.map((pref, index) => (
            <div key={index} className="text-center p-4 rounded-lg bg-surface/30 border border-border">
              <div className="w-10 h-10 mx-auto mb-3 rounded-lg bg-accent/10 flex items-center justify-center">
                <Icon name={pref?.icon} size={20} className="text-accent" />
              </div>
              <div className="space-y-1">
                <p className="text-xs text-text-muted">{pref?.label}</p>
                <p className="font-semibold text-text-primary text-sm">{pref?.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Favorite Games */}
      <div className="gaming-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-text-primary">Favorite Games</h2>
          <Link 
            to="/game-catalog-universe-explorer"
            className="text-accent hover:text-accent/80 text-sm font-medium transition-colors"
          >
            Browse More Games
          </Link>
        </div>

        <div className="space-y-4">
          {favoriteGames?.map((game) => (
            <div
              key={game?.id}
              className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-accent/30 bg-surface/20 hover:bg-surface/40 transition-all duration-300 group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-surface">
                  <Image
                    src={game?.icon}
                    alt={game?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-semibold text-text-primary group-hover:text-accent transition-colors">
                      {game?.name}
                    </h3>
                    <span className="px-2 py-1 text-xs bg-accent/10 text-accent rounded-full">
                      {game?.category}
                    </span>
                  </div>
                  <p className="text-sm text-text-muted">Last purchase: {game?.lastPurchase}</p>
                </div>
              </div>

              <div className="text-right">
                <div className="font-semibold text-text-primary">{game?.totalSpent}</div>
                <div className="text-xs text-text-muted">Total spent</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Recommendations */}
      <div className="gaming-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-text-primary">Recommended for You</h2>
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <Icon name="Sparkles" size={16} className="text-accent" />
            <span>AI Powered</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendations?.map((game) => (
            <div
              key={game?.id}
              className="p-4 rounded-lg border border-border hover:border-accent/30 bg-surface/20 hover:bg-surface/40 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-center space-x-4 mb-3">
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-surface">
                  <Image
                    src={game?.icon}
                    alt={game?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-text-primary group-hover:text-accent transition-colors">
                      {game?.name}
                    </h3>
                    <div className="flex items-center space-x-1">
                      <Icon name="Star" size={14} className="text-conversion-cta fill-current" />
                      <span className="text-sm font-medium text-text-primary">{game?.rating}</span>
                    </div>
                  </div>
                  <span className="px-2 py-1 text-xs bg-gaming-accent/10 text-gaming-accent rounded-full">
                    {game?.category}
                  </span>
                </div>
              </div>
              
              <p className="text-sm text-text-muted mb-3">{game?.reason}</p>
              
              <Button variant="outline" size="sm" fullWidth>
                <Icon name="Plus" size={16} className="mr-2" />
                Add to Favorites
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GamingProfile;