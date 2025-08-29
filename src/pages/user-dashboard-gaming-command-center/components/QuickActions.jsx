import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';


const QuickActions = () => {
  const quickActions = [
    {
      id: 1,
      title: "Reorder Favorites",
      description: "Instantly buy your most purchased top-ups",
      icon: "RotateCcw",
      color: "accent",
      action: "reorder"
    },
    {
      id: 2,
      title: "Browse Games",
      description: "Discover new games and top-up options",
      icon: "Search",
      color: "gaming-accent",
      link: "/game-catalog-universe-explorer"
    },
    {
      id: 3,
      title: "Track Orders",
      description: "Check status of recent purchases",
      icon: "Package",
      color: "conversion-cta",
      link: "/order-tracking-real-time-status-hub"
    },
    {
      id: 4,
      title: "Account Settings",
      description: "Manage security and preferences",
      icon: "Settings",
      color: "text-secondary",
      action: "settings"
    }
  ];

  const handleQuickAction = (action) => {
    if (action === 'reorder') {
      // Mock reorder functionality
      console.log('Reordering favorite items...');
    } else if (action === 'settings') {
      // Mock settings navigation
      console.log('Opening account settings...');
    }
  };

  return (
    <div className="gaming-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-text-primary">Quick Actions</h2>
        <div className="w-2 h-2 bg-gaming-accent rounded-full animate-pulse-glow"></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions?.map((action) => (
          <div key={action?.id}>
            {action?.link ? (
              <Link
                to={action?.link}
                className="block p-4 rounded-lg border border-border hover:border-accent/50 bg-surface/30 hover:bg-surface/50 transition-all duration-300 group"
              >
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center bg-${action?.color}/10 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon 
                      name={action?.icon} 
                      size={24} 
                      className={`text-${action?.color} group-hover:text-accent transition-colors`}
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary group-hover:text-accent transition-colors">
                      {action?.title}
                    </h3>
                    <p className="text-xs text-text-muted mt-1">
                      {action?.description}
                    </p>
                  </div>
                </div>
              </Link>
            ) : (
              <button
                onClick={() => handleQuickAction(action?.action)}
                className="w-full p-4 rounded-lg border border-border hover:border-accent/50 bg-surface/30 hover:bg-surface/50 transition-all duration-300 group"
              >
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center bg-${action?.color}/10 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon 
                      name={action?.icon} 
                      size={24} 
                      className={`text-${action?.color} group-hover:text-accent transition-colors`}
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary group-hover:text-accent transition-colors">
                      {action?.title}
                    </h3>
                    <p className="text-xs text-text-muted mt-1">
                      {action?.description}
                    </p>
                  </div>
                </div>
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;