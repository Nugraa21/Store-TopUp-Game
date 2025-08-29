import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ActivityFeed = () => {
  const [activities, setActivities] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const mockActivities = [
    {
      id: 1,
      type: "purchase",
      game: "Genshin Impact",
      amount: "980 Genesis Crystals",
      location: "New York",
      timeAgo: "2 minutes ago",
      icon: "Zap"
    },
    {
      id: 2,
      type: "purchase",
      game: "PUBG Mobile",
      amount: "660 UC",
      location: "Los Angeles",
      timeAgo: "5 minutes ago",
      icon: "Target"
    },
    {
      id: 3,
      type: "purchase",
      game: "Free Fire",
      amount: "1080 Diamonds",
      location: "Chicago",
      timeAgo: "8 minutes ago",
      icon: "Flame"
    },
    {
      id: 4,
      type: "purchase",
      game: "Valorant",
      amount: "2050 VP",
      location: "Miami",
      timeAgo: "12 minutes ago",
      icon: "Crosshair"
    },
    {
      id: 5,
      type: "purchase",
      game: "Mobile Legends",
      amount: "429 Diamonds",
      location: "Seattle",
      timeAgo: "15 minutes ago",
      icon: "Shield"
    },
    {
      id: 6,
      type: "purchase",
      game: "Call of Duty Mobile",
      amount: "800 CP",
      location: "Boston",
      timeAgo: "18 minutes ago",
      icon: "Rifle"
    },
    {
      id: 7,
      type: "purchase",
      game: "Clash Royale",
      amount: "500 Gems",
      location: "Denver",
      timeAgo: "22 minutes ago",
      icon: "Crown"
    },
    {
      id: 8,
      type: "purchase",
      game: "Fortnite",
      amount: "1000 V-Bucks",
      location: "Phoenix",
      timeAgo: "25 minutes ago",
      icon: "Gamepad2"
    }
  ];

  const stats = [
    {
      label: "Active Gamers",
      value: "500K+",
      icon: "Users",
      color: "text-gaming-accent"
    },
    {
      label: "Games Supported",
      value: "150+",
      icon: "Gamepad2",
      color: "text-accent"
    },
    {
      label: "Transactions Today",
      value: "25K+",
      icon: "CreditCard",
      color: "text-conversion-cta"
    },
    {
      label: "Countries Served",
      value: "50+",
      icon: "Globe",
      color: "text-gaming-accent"
    }
  ];

  useEffect(() => {
    setActivities(mockActivities);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % activities?.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [activities?.length]);

  const currentActivity = activities?.[currentIndex];

  return (
    <section className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-3 h-3 bg-gaming-accent rounded-full animate-pulse-glow"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Live Activity</h2>
            <div className="w-3 h-3 bg-gaming-accent rounded-full animate-pulse-glow"></div>
          </div>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            See what gamers around the world are purchasing right now. 
            <span className="text-accent font-semibold"> Join the action!</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Real-time Activity Feed */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-4 h-4 bg-gaming-accent rounded-full animate-pulse-glow"></div>
              <h3 className="text-2xl font-bold text-white">Real-time Purchases</h3>
            </div>

            {/* Current Activity Display */}
            {currentActivity && (
              <div className="gaming-card p-6 border-l-4 border-accent slide-in-right">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon name={currentActivity?.icon} size={20} className="text-accent" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-white font-semibold">Someone just topped up</span>
                      <div className="w-2 h-2 bg-gaming-accent rounded-full animate-pulse-glow"></div>
                    </div>
                    <div className="text-accent font-bold text-lg mb-1">
                      {currentActivity?.amount} in {currentActivity?.game}
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-text-secondary">
                      <div className="flex items-center space-x-1">
                        <Icon name="MapPin" size={12} />
                        <span>{currentActivity?.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="Clock" size={12} />
                        <span>{currentActivity?.timeAgo}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Activity History Preview */}
            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-white mb-4">Recent Activity</h4>
              {activities?.slice(0, 4)?.map((activity, index) => (
                <div
                  key={activity?.id}
                  className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-accent/10 border border-accent/20' :'bg-surface/30 hover:bg-surface/50'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    index === currentIndex ? 'bg-accent/20' : 'bg-surface'
                  }`}>
                    <Icon name={activity?.icon} size={14} className={
                      index === currentIndex ? 'text-accent' : 'text-text-secondary'
                    } />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-white truncate">
                      {activity?.amount} • {activity?.game}
                    </div>
                    <div className="text-xs text-text-secondary">
                      {activity?.location} • {activity?.timeAgo}
                    </div>
                  </div>
                  {index === currentIndex && (
                    <div className="w-2 h-2 bg-gaming-accent rounded-full animate-pulse-glow"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Platform Statistics */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <Icon name="BarChart3" size={24} className="text-accent" />
              <h3 className="text-2xl font-bold text-white">Platform Stats</h3>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {stats?.map((stat, index) => (
                <div key={index} className="gaming-card p-6 text-center group hover:border-accent/50 transition-all duration-300">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-surface flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon name={stat?.icon} size={24} className={stat?.color} />
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">{stat?.value}</div>
                  <div className="text-sm text-text-secondary">{stat?.label}</div>
                </div>
              ))}
            </div>

            {/* Trust Indicators */}
            <div className="gaming-card p-6 mt-8">
              <div className="flex items-center space-x-3 mb-4">
                <Icon name="Shield" size={20} className="text-gaming-accent" />
                <h4 className="text-lg font-semibold text-white">Why Gamers Trust Us</h4>
              </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-gaming-accent rounded-full"></div>
                  <span className="text-text-secondary">Instant delivery guaranteed</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-gaming-accent rounded-full"></div>
                  <span className="text-text-secondary">24/7 customer support</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-gaming-accent rounded-full"></div>
                  <span className="text-text-secondary">Secure payment processing</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-gaming-accent rounded-full"></div>
                  <span className="text-text-secondary">Money-back guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ActivityFeed;