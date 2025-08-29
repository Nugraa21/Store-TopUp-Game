import React from 'react';
import Icon from '../../../components/AppIcon';

const DashboardStats = () => {
  const stats = [
    {
      id: 1,
      title: "Total Top-ups",
      value: "247",
      change: "+12%",
      changeType: "positive",
      icon: "Zap",
      description: "This month"
    },
    {
      id: 2,
      title: "Games Played",
      value: "18",
      change: "+3",
      changeType: "positive",
      icon: "Gamepad2",
      description: "Active games"
    },
    {
      id: 3,
      title: "Total Spent",
      value: "$2,847",
      change: "-5%",
      changeType: "negative",
      icon: "DollarSign",
      description: "Last 30 days"
    },
    {
      id: 4,
      title: "Loyalty Points",
      value: "15,420",
      change: "+890",
      changeType: "positive",
      icon: "Star",
      description: "Available points"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats?.map((stat) => (
        <div
          key={stat?.id}
          className="gaming-card p-6 hover:gaming-glow-hover transition-all duration-300 group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
              stat?.changeType === 'positive' ? 'bg-gaming-accent/10' : 'bg-accent/10'
            }`}>
              <Icon 
                name={stat?.icon} 
                size={24} 
                className={stat?.changeType === 'positive' ? 'text-gaming-accent' : 'text-accent'}
              />
            </div>
            <div className={`flex items-center space-x-1 text-sm font-medium ${
              stat?.changeType === 'positive' ? 'text-gaming-accent' : 'text-error'
            }`}>
              <Icon 
                name={stat?.changeType === 'positive' ? 'TrendingUp' : 'TrendingDown'} 
                size={16} 
              />
              <span>{stat?.change}</span>
            </div>
          </div>
          
          <div className="space-y-1">
            <h3 className="text-2xl font-bold text-text-primary group-hover:text-accent transition-colors">
              {stat?.value}
            </h3>
            <p className="text-sm font-medium text-text-secondary">
              {stat?.title}
            </p>
            <p className="text-xs text-text-muted">
              {stat?.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;