import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Import all dashboard components
import DashboardStats from './components/DashboardStats';
import QuickActions from './components/QuickActions';
import RecentOrders from './components/RecentOrders';
import GamingProfile from './components/GamingProfile';
import LoyaltyProgram from './components/LoyaltyProgram';
import ActivityFeed from './components/ActivityFeed';
import WishlistSection from './components/WishlistSection';
import AccountSettings from './components/AccountSettings';

const UserDashboard = () => {
  const [activeSection, setActiveSection] = useState('overview');

  const sidebarItems = [
    {
      id: 'overview',
      label: 'Dashboard Overview',
      icon: 'LayoutDashboard',
      description: 'Your gaming stats and quick actions'
    },
    {
      id: 'orders',
      label: 'Recent Orders',
      icon: 'Package',
      description: 'Track your purchases and history'
    },
    {
      id: 'profile',
      label: 'Gaming Profile',
      icon: 'User',
      description: 'Favorite games and recommendations'
    },
    {
      id: 'wishlist',
      label: 'Wishlist',
      icon: 'Heart',
      description: 'Saved games and price alerts'
    },
    {
      id: 'loyalty',
      label: 'Loyalty Program',
      icon: 'Star',
      description: 'Points, rewards and tier status'
    },
    {
      id: 'activity',
      label: 'Activity Feed',
      icon: 'Activity',
      description: 'Recent account activity'
    },
    {
      id: 'settings',
      label: 'Account Settings',
      icon: 'Settings',
      description: 'Security and preferences'
    }
  ];

  const userInfo = {
    username: "GamerPro2024",
    email: "gamer@example.com",
    tier: "Gold Gamer",
    level: 3,
    joinDate: "March 2023",
    totalSpent: "$2,847",
    loyaltyPoints: 15420
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div className="space-y-8">
            <DashboardStats />
            <QuickActions />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <RecentOrders />
              <ActivityFeed />
            </div>
          </div>
        );
      case 'orders':
        return <RecentOrders />;
      case 'profile':
        return <GamingProfile />;
      case 'wishlist':
        return <WishlistSection />;
      case 'loyalty':
        return <LoyaltyProgram />;
      case 'activity':
        return <ActivityFeed />;
      case 'settings':
        return <AccountSettings />;
      default:
        return (
          <div className="space-y-8">
            <DashboardStats />
            <QuickActions />
          </div>
        );
    }
  };

  return (
    <>
      <Helmet>
        <title>Gaming Command Center - User Dashboard | Nugra Store</title>
        <meta name="description" content="Manage your gaming purchases, track orders, view loyalty rewards, and customize your gaming profile in your personal command center." />
        <meta name="keywords" content="gaming dashboard, user account, order tracking, loyalty program, gaming profile, Nugra Store" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <div className="pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Welcome Header */}
            <div className="mb-8">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="mb-4 lg:mb-0">
                  <div className="flex items-center space-x-4 mb-2">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-gaming-accent flex items-center justify-center">
                      <Icon name="User" size={32} className="text-primary" />
                    </div>
                    <div>
                      <h1 className="text-3xl font-bold text-text-primary">
                        Welcome back, <span className="text-holographic">{userInfo?.username}</span>
                      </h1>
                      <p className="text-text-secondary">
                        {userInfo?.tier} • Level {userInfo?.level} • Member since {userInfo?.joinDate}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-6 text-sm">
                  <div className="text-center">
                    <div className="font-bold text-text-primary">{userInfo?.totalSpent}</div>
                    <div className="text-text-muted">Total Spent</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-gaming-accent">{userInfo?.loyaltyPoints?.toLocaleString()}</div>
                    <div className="text-text-muted">Loyalty Points</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gaming-accent rounded-full animate-pulse-glow"></div>
                    <span className="text-text-secondary font-gaming">ONLINE</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
              {/* Sidebar Navigation */}
              <div className="lg:w-80 flex-shrink-0">
                <div className="gaming-card p-6 sticky top-24">
                  <h2 className="text-lg font-semibold text-text-primary mb-4">Command Center</h2>
                  <nav className="space-y-2">
                    {sidebarItems?.map((item) => (
                      <button
                        key={item?.id}
                        onClick={() => setActiveSection(item?.id)}
                        className={`w-full flex items-center space-x-3 p-3 rounded-lg text-left transition-all duration-200 group ${
                          activeSection === item?.id
                            ? 'bg-accent text-accent-foreground'
                            : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
                        }`}
                      >
                        <Icon 
                          name={item?.icon} 
                          size={20} 
                          className={`${
                            activeSection === item?.id 
                              ? 'text-accent-foreground' 
                              : 'text-text-muted group-hover:text-accent'
                          } transition-colors`}
                        />
                        <div className="flex-1">
                          <div className="font-medium">{item?.label}</div>
                          <div className={`text-xs ${
                            activeSection === item?.id 
                              ? 'text-accent-foreground/80' 
                              : 'text-text-muted'
                          }`}>
                            {item?.description}
                          </div>
                        </div>
                        {activeSection === item?.id && (
                          <div className="w-2 h-2 bg-accent-foreground rounded-full animate-pulse-glow"></div>
                        )}
                      </button>
                    ))}
                  </nav>

                  {/* Quick Stats in Sidebar */}
                  <div className="mt-6 pt-6 border-t border-border">
                    <h3 className="text-sm font-medium text-text-secondary mb-3">Quick Stats</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-text-muted">Active Orders</span>
                        <span className="font-medium text-conversion-cta">2</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-text-muted">Wishlist Items</span>
                        <span className="font-medium text-text-primary">4</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-text-muted">Games Played</span>
                        <span className="font-medium text-text-primary">18</span>
                      </div>
                    </div>
                  </div>

                  {/* Support Section */}
                  <div className="mt-6 pt-6 border-t border-border">
                    <Button variant="outline" size="sm" fullWidth>
                      <Icon name="HelpCircle" size={16} className="mr-2" />
                      Need Help?
                    </Button>
                  </div>
                </div>
              </div>

              {/* Main Content Area */}
              <div className="flex-1 min-w-0">
                {renderContent()}
              </div>
            </div>
          </div>
        </div>

        {/* Neural network connection lines */}
        <svg className="fixed bottom-0 left-0 w-full h-px overflow-visible pointer-events-none">
          <line 
            x1="0" 
            y1="0" 
            x2="100%" 
            y2="0" 
            className="neural-connection opacity-20"
          />
        </svg>
      </div>
    </>
  );
};

export default UserDashboard;