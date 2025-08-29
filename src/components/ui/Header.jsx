import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ className = '' }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navigationItems = [
    {
      name: 'Home',
      path: '/homepage-gaming-e-commerce-hub',
      icon: 'Home'
    },
    {
      name: 'Games',
      path: '/game-catalog-universe-explorer',
      icon: 'Gamepad2'
    },
    {
      name: 'Top-Up',
      path: '/individual-game-page-top-up-command-center',
      icon: 'Zap'
    },
    {
      name: 'Dashboard',
      path: '/user-dashboard-gaming-command-center',
      icon: 'LayoutDashboard'
    }
  ];

  const moreMenuItems = [
    {
      name: 'Checkout',
      path: '/checkout-payment-secure-transaction-engine',
      icon: 'CreditCard'
    },
    {
      name: 'Orders',
      path: '/order-tracking-real-time-status-hub',
      icon: 'Package'
    }
  ];

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const Logo = () => (
    <Link to="/homepage-gaming-e-commerce-hub" className="flex items-center space-x-3 group">
      <div className="relative">
        <div className="w-10 h-10 bg-gradient-to-br from-accent to-gaming-accent rounded-lg flex items-center justify-center gaming-glow-hover transition-all duration-300 group-hover:scale-105">
          <Icon name="Zap" size={24} className="text-primary" />
        </div>
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-gaming-accent rounded-full animate-pulse-glow"></div>
      </div>
      <div className="flex flex-col">
        <span className="text-xl font-bold text-holographic">Nugra</span>
        <span className="text-xs text-text-secondary font-gaming tracking-wider">STORE</span>
      </div>
    </Link>
  );

  const NavItem = ({ item, isMobile = false }) => (
    <Link
      to={item?.path}
      className={`neural-nav-item flex items-center space-x-2 ${
        isMobile ? 'w-full px-4 py-3 rounded-lg' : 'px-3 py-2 rounded-md'
      } ${
        isActivePath(item?.path)
          ? 'text-accent bg-accent/10 border border-accent/20' :'text-text-secondary hover:text-accent hover:bg-surface/50'
      } transition-all duration-300 group`}
    >
      <Icon 
        name={item?.icon} 
        size={18} 
        className={`${isActivePath(item?.path) ? 'text-accent' : 'text-text-secondary group-hover:text-accent'} transition-colors duration-300`}
      />
      <span className="font-medium">{item?.name}</span>
      {isActivePath(item?.path) && (
        <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse-glow ml-auto"></div>
      )}
    </Link>
  );

  const MoreMenu = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div className="relative">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-1 text-text-secondary hover:text-accent"
        >
          <Icon name="MoreHorizontal" size={18} />
          <span className="font-medium">More</span>
        </Button>
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-40" 
              onClick={() => setIsOpen(false)}
            ></div>
            <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-lg shadow-gaming z-50 glass-morphism">
              <div className="py-2">
                {moreMenuItems?.map((item) => (
                  <Link
                    key={item?.path}
                    to={item?.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center space-x-3 px-4 py-2 text-sm ${
                      isActivePath(item?.path)
                        ? 'text-accent bg-accent/10' :'text-text-secondary hover:text-accent hover:bg-surface/50'
                    } transition-colors duration-200`}
                  >
                    <Icon name={item?.icon} size={16} />
                    <span>{item?.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    );
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-gaming' 
          : 'bg-background/80 backdrop-blur-sm'
      } ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <NavItem key={item?.path} item={item} />
            ))}
            <MoreMenu />
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-text-secondary">
              <div className="w-2 h-2 bg-gaming-accent rounded-full animate-pulse-glow"></div>
              <span className="font-gaming">500K+ Gamers</span>
            </div>
            
            <Button variant="ghost" size="sm" className="relative">
              <Icon name="ShoppingCart" size={18} />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-conversion-cta text-conversion-cta-foreground text-xs rounded-full flex items-center justify-center font-bold">
                2
              </div>
            </Button>

            <Button variant="outline" size="sm">
              <Icon name="User" size={16} className="mr-2" />
              Login
            </Button>

            <Button variant="default" size="sm" className="gaming-glow-hover">
              <Icon name="Zap" size={16} className="mr-2" />
              Start Gaming
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="relative">
              <Icon name="ShoppingCart" size={18} />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-conversion-cta text-conversion-cta-foreground text-xs rounded-full flex items-center justify-center font-bold">
                2
              </div>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-text-secondary hover:text-accent"
            >
              <Icon name={isMenuOpen ? "X" : "Menu"} size={20} />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-md">
            <nav className="px-4 py-4 space-y-2">
              {navigationItems?.map((item) => (
                <NavItem key={item?.path} item={item} isMobile />
              ))}
              
              <div className="border-t border-border pt-4 mt-4">
                <div className="text-xs text-text-muted uppercase tracking-wider font-gaming mb-2">
                  More Options
                </div>
                {moreMenuItems?.map((item) => (
                  <NavItem key={item?.path} item={item} isMobile />
                ))}
              </div>

              <div className="border-t border-border pt-4 mt-4 space-y-3">
                <div className="flex items-center justify-center space-x-2 text-sm text-text-secondary">
                  <div className="w-2 h-2 bg-gaming-accent rounded-full animate-pulse-glow"></div>
                  <span className="font-gaming">500K+ Gamers Trust Nugra</span>
                </div>
                
                <div className="flex space-x-3">
                  <Button variant="outline" size="sm" fullWidth>
                    <Icon name="User" size={16} className="mr-2" />
                    Login
                  </Button>
                  <Button variant="default" size="sm" fullWidth className="gaming-glow-hover">
                    <Icon name="Zap" size={16} className="mr-2" />
                    Start Gaming
                  </Button>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
      {/* Neural network connection lines */}
      <svg className="absolute bottom-0 left-0 w-full h-px overflow-visible">
        <line 
          x1="0" 
          y1="0" 
          x2="100%" 
          y2="0" 
          className="neural-connection opacity-30"
        />
      </svg>
    </header>
  );
};

export default Header;