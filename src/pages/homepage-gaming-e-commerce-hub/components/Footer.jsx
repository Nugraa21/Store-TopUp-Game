import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const footerSections = [
    {
      title: "Games",
      links: [
        { name: "Popular Games", href: "/game-catalog-universe-explorer" },
        { name: "New Releases", href: "/game-catalog-universe-explorer?filter=new" },
        { name: "Mobile Games", href: "/game-catalog-universe-explorer?category=mobile" },
        { name: "PC Games", href: "/game-catalog-universe-explorer?category=pc" },
        { name: "Console Games", href: "/game-catalog-universe-explorer?category=console" }
      ]
    },
    {
      title: "Account",
      links: [
        { name: "Dashboard", href: "/user-dashboard-gaming-command-center" },
        { name: "Order History", href: "/order-tracking-real-time-status-hub" },
        { name: "Wishlist", href: "/user-dashboard-gaming-command-center?tab=wishlist" },
        { name: "Profile Settings", href: "/user-dashboard-gaming-command-center?tab=profile" },
        { name: "Payment Methods", href: "/user-dashboard-gaming-command-center?tab=payments" }
      ]
    },
    {
      title: "Support",
      links: [
        { name: "Help Center", href: "/support" },
        { name: "Contact Us", href: "/contact" },
        { name: "Live Chat", href: "#", onClick: () => console.log('Open live chat') },
        { name: "FAQ", href: "/faq" },
        { name: "Refund Policy", href: "/refund-policy" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "/about" },
        { name: "Careers", href: "/careers" },
        { name: "Press", href: "/press" },
        { name: "Blog", href: "/blog" },
        { name: "Partnerships", href: "/partnerships" }
      ]
    }
  ];

  const socialLinks = [
    { name: "Discord", icon: "MessageCircle", href: "https://discord.gg/nugra", color: "hover:text-purple-400" },
    { name: "Twitter", icon: "Twitter", href: "https://twitter.com/nugrastore", color: "hover:text-blue-400" },
    { name: "YouTube", icon: "Youtube", href: "https://youtube.com/nugrastore", color: "hover:text-red-400" },
    { name: "Instagram", icon: "Instagram", href: "https://instagram.com/nugrastore", color: "hover:text-pink-400" },
    { name: "Twitch", icon: "Tv", href: "https://twitch.tv/nugrastore", color: "hover:text-purple-500" }
  ];

  const paymentMethods = [
    { name: "Visa", icon: "CreditCard" },
    { name: "Mastercard", icon: "CreditCard" },
    { name: "PayPal", icon: "Wallet" },
    { name: "Apple Pay", icon: "Smartphone" },
    { name: "Google Pay", icon: "Smartphone" }
  ];

  const trustBadges = [
    { name: "SSL Secured", icon: "Shield", description: "256-bit SSL encryption" },
    { name: "PCI Compliant", icon: "Lock", description: "Payment Card Industry certified" },
    { name: "24/7 Support", icon: "Headphones", description: "Round-the-clock assistance" },
    { name: "Money Back", icon: "RotateCcw", description: "30-day guarantee" }
  ];

  return (
    <footer className="bg-primary border-t border-border">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/homepage-gaming-e-commerce-hub" className="flex items-center space-x-3 mb-6">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-gaming-accent rounded-lg flex items-center justify-center gaming-glow">
                  <Icon name="Zap" size={28} className="text-primary" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-gaming-accent rounded-full animate-pulse-glow"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-holographic">Nugra</span>
                <span className="text-sm text-text-secondary font-gaming tracking-wider">STORE</span>
              </div>
            </Link>
            
            <p className="text-text-secondary mb-6 leading-relaxed">
              Your ultimate gaming destination for instant top-ups and premium currencies. 
              Trusted by over 500K gamers worldwide for secure, fast, and reliable transactions.
            </p>

            {/* Social Links */}
            <div className="flex items-center space-x-4 mb-6">
              {socialLinks?.map((social) => (
                <a
                  key={social?.name}
                  href={social?.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 bg-surface rounded-lg flex items-center justify-center text-text-secondary transition-all duration-300 hover:scale-110 ${social?.color}`}
                  aria-label={social?.name}
                >
                  <Icon name={social?.icon} size={18} />
                </a>
              ))}
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="text-white font-semibold">Stay Updated</h4>
              <div className="flex space-x-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 bg-surface border border-border rounded-lg text-white placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent text-sm"
                />
                <button className="px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors duration-300 text-sm font-medium">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections?.map((section) => (
            <div key={section?.title}>
              <h3 className="text-white font-semibold mb-4">{section?.title}</h3>
              <ul className="space-y-3">
                {section?.links?.map((link) => (
                  <li key={link?.name}>
                    {link?.href?.startsWith('#') ? (
                      <button
                        onClick={link?.onClick}
                        className="text-text-secondary hover:text-accent transition-colors duration-300 text-sm"
                      >
                        {link?.name}
                      </button>
                    ) : (
                      <Link
                        to={link?.href}
                        className="text-text-secondary hover:text-accent transition-colors duration-300 text-sm"
                      >
                        {link?.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      {/* Trust Badges Section */}
      <div className="border-t border-border bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustBadges?.map((badge) => (
              <div key={badge?.name} className="flex items-center space-x-3 group">
                <div className="w-10 h-10 bg-gaming-accent/20 rounded-lg flex items-center justify-center group-hover:bg-gaming-accent/30 transition-colors duration-300">
                  <Icon name={badge?.icon} size={18} className="text-gaming-accent" />
                </div>
                <div>
                  <div className="text-white font-medium text-sm">{badge?.name}</div>
                  <div className="text-text-secondary text-xs">{badge?.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Bottom Footer */}
      <div className="border-t border-border bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-text-secondary text-sm">
              © {currentYear} Nugra Store. All rights reserved. | 
              <Link to="/privacy-policy" className="hover:text-accent transition-colors duration-300 ml-1">
                Privacy Policy
              </Link> | 
              <Link to="/terms-of-service" className="hover:text-accent transition-colors duration-300 ml-1">
                Terms of Service
              </Link>
            </div>

            {/* Payment Methods */}
            <div className="flex items-center space-x-4">
              <span className="text-text-secondary text-sm">We Accept:</span>
              <div className="flex items-center space-x-2">
                {paymentMethods?.map((method) => (
                  <div
                    key={method?.name}
                    className="w-8 h-8 bg-surface rounded flex items-center justify-center"
                    title={method?.name}
                  >
                    <Icon name={method?.icon} size={14} className="text-text-secondary" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-4 pt-4 border-t border-border text-center">
            <p className="text-text-secondary text-xs">
              Nugra Store is not affiliated with any game publishers. All game names, logos, and trademarks are property of their respective owners.
            </p>
          </div>
        </div>
      </div>
      {/* Neural network connection lines */}
      <svg className="absolute bottom-0 left-0 w-full h-px overflow-visible opacity-30">
        <line 
          x1="0" 
          y1="0" 
          x2="100%" 
          y2="0" 
          className="neural-connection"
        />
      </svg>
    </footer>
  );
};

export default Footer;