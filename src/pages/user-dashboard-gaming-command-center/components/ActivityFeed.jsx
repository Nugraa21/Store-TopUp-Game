import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActivityFeed = () => {
  const [filter, setFilter] = useState('all');

  const activities = [
    {
      id: 1,
      type: "purchase",
      title: "Top-up Completed",
      description: "1000 VP added to your Valorant account",
      amount: "$9.99",
      timestamp: "2024-08-29T14:32:00Z",
      icon: "Zap",
      color: "gaming-accent",
      status: "success"
    },
    {
      id: 2,
      type: "security",
      title: "Login from New Device",
      description: "Signed in from Chrome on Windows",
      location: "New York, US",
      timestamp: "2024-08-29T13:45:00Z",
      icon: "Shield",
      color: "conversion-cta",
      status: "info"
    },
    {
      id: 3,
      type: "purchase",
      title: "Order Processing",
      description: "275 Diamonds for Mobile Legends",
      amount: "$4.99",
      timestamp: "2024-08-29T13:15:00Z",
      icon: "Clock",
      color: "accent",
      status: "pending"
    },
    {
      id: 4,
      type: "loyalty",
      title: "Points Earned",
      description: "Received 250 loyalty points from recent purchase",
      points: "+250 pts",
      timestamp: "2024-08-29T12:30:00Z",
      icon: "Star",
      color: "gaming-accent",
      status: "success"
    },
    {
      id: 5,
      type: "account",
      title: "Profile Updated",
      description: "Gaming preferences and favorite genres updated",
      timestamp: "2024-08-28T19:45:00Z",
      icon: "User",
      color: "text-secondary",
      status: "info"
    },
    {
      id: 6,
      type: "purchase",
      title: "Refund Processed",
      description: "Refund for failed Free Fire transaction",
      amount: "+$19.99",
      timestamp: "2024-08-28T16:22:00Z",
      icon: "RefreshCw",
      color: "accent",
      status: "success"
    },
    {
      id: 7,
      type: "security",
      title: "Password Changed",
      description: "Account password updated successfully",
      timestamp: "2024-08-27T20:15:00Z",
      icon: "Lock",
      color: "gaming-accent",
      status: "success"
    },
    {
      id: 8,
      type: "purchase",
      title: "Top-up Completed",
      description: "300 Genesis Crystals for Genshin Impact",
      amount: "$4.99",
      timestamp: "2024-08-27T11:30:00Z",
      icon: "Zap",
      color: "gaming-accent",
      status: "success"
    }
  ];

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now - date) / (1000 * 60));
      return `${diffInMinutes}m ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  const filteredActivities = filter === 'all' 
    ? activities 
    : activities?.filter(activity => activity?.type === filter);

  const filterOptions = [
    { key: 'all', label: 'All Activity', icon: 'Activity' },
    { key: 'purchase', label: 'Purchases', icon: 'ShoppingCart' },
    { key: 'security', label: 'Security', icon: 'Shield' },
    { key: 'loyalty', label: 'Rewards', icon: 'Star' },
    { key: 'account', label: 'Account', icon: 'User' }
  ];

  return (
    <div className="gaming-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-text-primary">Recent Activity</h2>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <div className="w-2 h-2 bg-gaming-accent rounded-full animate-pulse-glow"></div>
          <span className="font-gaming">LIVE</span>
        </div>
      </div>
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filterOptions?.map((option) => (
          <button
            key={option?.key}
            onClick={() => setFilter(option?.key)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              filter === option?.key
                ? 'bg-accent text-accent-foreground'
                : 'text-text-secondary hover:text-text-primary hover:bg-surface/50 border border-border'
            }`}
          >
            <Icon name={option?.icon} size={14} />
            <span>{option?.label}</span>
          </button>
        ))}
      </div>
      {/* Activity List */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {filteredActivities?.length > 0 ? (
          filteredActivities?.map((activity) => (
            <div
              key={activity?.id}
              className="flex items-start space-x-4 p-4 rounded-lg border border-border hover:border-accent/30 bg-surface/20 hover:bg-surface/40 transition-all duration-300 group"
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-${activity?.color}/10 flex-shrink-0`}>
                <Icon 
                  name={activity?.icon} 
                  size={20} 
                  className={`text-${activity?.color}`}
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-text-primary group-hover:text-accent transition-colors">
                    {activity?.title}
                  </h3>
                  <span className="text-xs text-text-muted flex-shrink-0">
                    {formatTimestamp(activity?.timestamp)}
                  </span>
                </div>
                
                <p className="text-sm text-text-secondary mb-2">
                  {activity?.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-xs text-text-muted">
                    {activity?.location && (
                      <span className="flex items-center space-x-1">
                        <Icon name="MapPin" size={12} />
                        <span>{activity?.location}</span>
                      </span>
                    )}
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      activity?.status === 'success' ? 'bg-gaming-accent/10 text-gaming-accent' :
                      activity?.status === 'pending'? 'bg-conversion-cta/10 text-conversion-cta' : 'bg-accent/10 text-accent'
                    }`}>
                      {activity?.status}
                    </span>
                  </div>
                  
                  {(activity?.amount || activity?.points) && (
                    <div className={`font-semibold text-sm ${
                      activity?.amount?.startsWith('+') ? 'text-gaming-accent' : 'text-text-primary'
                    }`}>
                      {activity?.amount || activity?.points}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <Icon name="Activity" size={48} className="text-text-muted mx-auto mb-4" />
            <p className="text-text-secondary">No activities found for the selected filter.</p>
          </div>
        )}
      </div>
      {filteredActivities?.length > 0 && (
        <div className="mt-6 pt-4 border-t border-border">
          <Button variant="outline" fullWidth>
            <Icon name="RotateCcw" size={16} className="mr-2" />
            Load More Activity
          </Button>
        </div>
      )}
    </div>
  );
};

export default ActivityFeed;