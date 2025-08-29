import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LoyaltyProgram = () => {
  const currentTier = {
    name: "Gold Gamer",
    level: 3,
    color: "conversion-cta",
    icon: "Crown",
    currentPoints: 15420,
    nextTierPoints: 25000,
    benefits: [
      "5% cashback on all purchases",
      "Priority customer support",
      "Exclusive game previews",
      "Monthly bonus points"
    ]
  };

  const nextTier = {
    name: "Platinum Pro",
    level: 4,
    benefits: [
      "10% cashback on all purchases",
      "VIP customer support",
      "Early access to new games",
      "Free monthly top-ups"
    ]
  };

  const recentRewards = [
    {
      id: 1,
      type: "cashback",
      amount: "250 points",
      description: "5% cashback from Valorant purchase",
      date: "2024-08-29",
      icon: "Coins"
    },
    {
      id: 2,
      type: "bonus",
      amount: "500 points",
      description: "Monthly loyalty bonus",
      date: "2024-08-28",
      icon: "Gift"
    },
    {
      id: 3,
      type: "referral",
      amount: "1000 points",
      description: "Friend referral bonus",
      date: "2024-08-27",
      icon: "Users"
    }
  ];

  const progressPercentage = (currentTier?.currentPoints / currentTier?.nextTierPoints) * 100;
  const pointsToNext = currentTier?.nextTierPoints - currentTier?.currentPoints;

  return (
    <div className="space-y-6">
      {/* Current Tier Status */}
      <div className="gaming-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-text-primary">Loyalty Program</h2>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-gaming-accent rounded-full animate-pulse-glow"></div>
            <span className="text-sm text-text-secondary font-gaming">ACTIVE</span>
          </div>
        </div>

        {/* Current Tier Card */}
        <div className="relative p-6 rounded-xl bg-gradient-to-br from-conversion-cta/10 to-conversion-cta/5 border border-conversion-cta/20 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-lg bg-conversion-cta/20 flex items-center justify-center">
                <Icon name={currentTier?.icon} size={24} className="text-conversion-cta" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-text-primary">{currentTier?.name}</h3>
                <p className="text-sm text-text-secondary">Level {currentTier?.level} Member</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-conversion-cta">
                {currentTier?.currentPoints?.toLocaleString()}
              </div>
              <div className="text-sm text-text-muted">Points Available</div>
            </div>
          </div>

          {/* Progress to Next Tier */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-text-secondary">Progress to {nextTier?.name}</span>
              <span className="text-sm font-medium text-text-primary">
                {pointsToNext?.toLocaleString()} points to go
              </span>
            </div>
            <div className="w-full bg-surface/50 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-conversion-cta to-gaming-accent h-2 rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>

          {/* Current Benefits */}
          <div className="grid grid-cols-2 gap-3">
            {currentTier?.benefits?.map((benefit, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Icon name="Check" size={14} className="text-gaming-accent" />
                <span className="text-sm text-text-secondary">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Next Tier Preview */}
        <div className="p-4 rounded-lg border border-border bg-surface/20">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-text-primary">Next Tier: {nextTier?.name}</h4>
            <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded-full">
              Level {nextTier?.level}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {nextTier?.benefits?.map((benefit, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Icon name="Star" size={12} className="text-accent" />
                <span className="text-xs text-text-muted">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Recent Rewards */}
      <div className="gaming-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-text-primary">Recent Rewards</h2>
          <Button variant="ghost" size="sm">
            <Icon name="History" size={16} className="mr-2" />
            View All
          </Button>
        </div>

        <div className="space-y-4">
          {recentRewards?.map((reward) => (
            <div
              key={reward?.id}
              className="flex items-center justify-between p-4 rounded-lg border border-border bg-surface/20 hover:bg-surface/40 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-lg bg-gaming-accent/10 flex items-center justify-center">
                  <Icon name={reward?.icon} size={20} className="text-gaming-accent" />
                </div>
                <div>
                  <p className="font-medium text-text-primary">{reward?.description}</p>
                  <p className="text-sm text-text-muted">{reward?.date}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-gaming-accent">+{reward?.amount}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Points Actions */}
      <div className="gaming-card p-6">
        <h2 className="text-xl font-bold text-text-primary mb-6">Redeem Points</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg border border-border bg-surface/20 text-center">
            <Icon name="DollarSign" size={32} className="text-accent mx-auto mb-3" />
            <h3 className="font-semibold text-text-primary mb-2">Store Credit</h3>
            <p className="text-sm text-text-muted mb-3">Convert points to wallet balance</p>
            <Button variant="outline" size="sm" fullWidth>
              1000 pts = $1
            </Button>
          </div>

          <div className="p-4 rounded-lg border border-border bg-surface/20 text-center">
            <Icon name="Gift" size={32} className="text-gaming-accent mx-auto mb-3" />
            <h3 className="font-semibold text-text-primary mb-2">Free Top-ups</h3>
            <p className="text-sm text-text-muted mb-3">Get free game currency</p>
            <Button variant="outline" size="sm" fullWidth>
              5000 pts
            </Button>
          </div>

          <div className="p-4 rounded-lg border border-border bg-surface/20 text-center">
            <Icon name="Percent" size={32} className="text-conversion-cta mx-auto mb-3" />
            <h3 className="font-semibold text-text-primary mb-2">Discount Coupons</h3>
            <p className="text-sm text-text-muted mb-3">Save on future purchases</p>
            <Button variant="outline" size="sm" fullWidth>
              2500 pts
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoyaltyProgram;