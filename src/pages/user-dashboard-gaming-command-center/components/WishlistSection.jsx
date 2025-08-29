import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const WishlistSection = () => {
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      game: "Apex Legends",
      gameIcon: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=64&h=64&fit=crop&crop=center",
      item: "1000 Apex Coins",
      originalPrice: "$9.99",
      currentPrice: "$7.99",
      discount: "20%",
      priceAlert: true,
      category: "Battle Royale",
      addedDate: "2024-08-25"
    },
    {
      id: 2,
      game: "Fortnite",
      gameIcon: "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?w=64&h=64&fit=crop&crop=center",
      item: "2800 V-Bucks",
      originalPrice: "$19.99",
      currentPrice: "$19.99",
      discount: null,
      priceAlert: false,
      category: "Battle Royale",
      addedDate: "2024-08-23"
    },
    {
      id: 3,
      game: "League of Legends",
      gameIcon: "https://images.pixabay.com/photo/2018/05/08/21/29/cyber-3384242_1280.jpg?w=64&h=64&fit=crop&crop=center",
      item: "1380 RP",
      originalPrice: "$10.00",
      currentPrice: "$8.50",
      discount: "15%",
      priceAlert: true,
      category: "MOBA",
      addedDate: "2024-08-20"
    },
    {
      id: 4,
      game: "Clash of Clans",
      gameIcon: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=64&h=64&fit=crop&crop=center",
      item: "500 Gems",
      originalPrice: "$4.99",
      currentPrice: "$4.99",
      discount: null,
      priceAlert: false,
      category: "Strategy",
      addedDate: "2024-08-18"
    }
  ]);

  const removeFromWishlist = (itemId) => {
    setWishlistItems(items => items?.filter(item => item?.id !== itemId));
  };

  const togglePriceAlert = (itemId) => {
    setWishlistItems(items => 
      items?.map(item => 
        item?.id === itemId 
          ? { ...item, priceAlert: !item?.priceAlert }
          : item
      )
    );
  };

  const priceAlertCount = wishlistItems?.filter(item => item?.priceAlert)?.length;
  const discountedItems = wishlistItems?.filter(item => item?.discount);

  return (
    <div className="space-y-6">
      {/* Wishlist Header */}
      <div className="gaming-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-text-primary">My Wishlist</h2>
            <p className="text-sm text-text-secondary mt-1">
              {wishlistItems?.length} items • {priceAlertCount} price alerts active
            </p>
          </div>
          <div className="flex items-center space-x-3">
            {discountedItems?.length > 0 && (
              <div className="flex items-center space-x-2 px-3 py-2 bg-gaming-accent/10 text-gaming-accent rounded-lg">
                <Icon name="TrendingDown" size={16} />
                <span className="text-sm font-medium">{discountedItems?.length} on sale!</span>
              </div>
            )}
            <Link to="/game-catalog-universe-explorer">
              <Button variant="outline" size="sm">
                <Icon name="Plus" size={16} className="mr-2" />
                Add Games
              </Button>
            </Link>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 rounded-lg bg-surface/30">
            <div className="text-lg font-bold text-text-primary">{wishlistItems?.length}</div>
            <div className="text-xs text-text-muted">Total Items</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-surface/30">
            <div className="text-lg font-bold text-gaming-accent">{discountedItems?.length}</div>
            <div className="text-xs text-text-muted">On Sale</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-surface/30">
            <div className="text-lg font-bold text-accent">{priceAlertCount}</div>
            <div className="text-xs text-text-muted">Price Alerts</div>
          </div>
        </div>
      </div>
      {/* Wishlist Items */}
      <div className="gaming-card p-6">
        <div className="space-y-4">
          {wishlistItems?.length > 0 ? (
            wishlistItems?.map((item) => (
              <div
                key={item?.id}
                className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-accent/30 bg-surface/20 hover:bg-surface/40 transition-all duration-300 group"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-lg overflow-hidden bg-surface">
                    <Image
                      src={item?.gameIcon}
                      alt={item?.game}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-semibold text-text-primary group-hover:text-accent transition-colors">
                        {item?.game}
                      </h3>
                      <span className="px-2 py-1 text-xs bg-accent/10 text-accent rounded-full">
                        {item?.category}
                      </span>
                      {item?.discount && (
                        <span className="px-2 py-1 text-xs bg-gaming-accent/10 text-gaming-accent rounded-full font-medium">
                          -{item?.discount} OFF
                        </span>
                      )}
                    </div>
                    
                    <p className="text-sm text-text-secondary mb-2">{item?.item}</p>
                    
                    <div className="flex items-center space-x-4 text-xs text-text-muted">
                      <span>Added {item?.addedDate}</span>
                      {item?.priceAlert && (
                        <div className="flex items-center space-x-1 text-accent">
                          <Icon name="Bell" size={12} />
                          <span>Price alert active</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="flex items-center space-x-2">
                      {item?.discount ? (
                        <>
                          <span className="text-sm text-text-muted line-through">
                            {item?.originalPrice}
                          </span>
                          <span className="font-bold text-gaming-accent">
                            {item?.currentPrice}
                          </span>
                        </>
                      ) : (
                        <span className="font-bold text-text-primary">
                          {item?.currentPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => togglePriceAlert(item?.id)}
                      className={item?.priceAlert ? 'text-accent' : 'text-text-muted'}
                    >
                      <Icon name="Bell" size={16} />
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFromWishlist(item?.id)}
                      className="text-text-muted hover:text-error"
                    >
                      <Icon name="Trash2" size={16} />
                    </Button>
                    
                    <Link to="/individual-game-page-top-up-command-center">
                      <Button variant="default" size="sm">
                        <Icon name="ShoppingCart" size={16} className="mr-2" />
                        Buy Now
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <Icon name="Heart" size={64} className="text-text-muted mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-text-primary mb-2">Your wishlist is empty</h3>
              <p className="text-text-secondary mb-6">
                Start adding games you're interested in to keep track of prices and deals.
              </p>
              <Link to="/game-catalog-universe-explorer">
                <Button variant="default">
                  <Icon name="Search" size={16} className="mr-2" />
                  Browse Games
                </Button>
              </Link>
            </div>
          )}
        </div>

        {wishlistItems?.length > 0 && (
          <div className="mt-6 pt-4 border-t border-border">
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" fullWidth>
                <Icon name="ShoppingCart" size={16} className="mr-2" />
                Add All to Cart
              </Button>
              <Button variant="ghost" fullWidth>
                <Icon name="Share" size={16} className="mr-2" />
                Share Wishlist
              </Button>
            </div>
          </div>
        )}
      </div>
      {/* Price Alert Settings */}
      {priceAlertCount > 0 && (
        <div className="gaming-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Price Alert Settings</h3>
            <Icon name="Settings" size={20} className="text-text-secondary" />
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-surface/30">
              <div>
                <p className="font-medium text-text-primary">Email Notifications</p>
                <p className="text-sm text-text-muted">Get notified when prices drop</p>
              </div>
              <div className="w-2 h-2 bg-gaming-accent rounded-full animate-pulse-glow"></div>
            </div>
            
            <div className="flex items-center justify-between p-3 rounded-lg bg-surface/30">
              <div>
                <p className="font-medium text-text-primary">Push Notifications</p>
                <p className="text-sm text-text-muted">Instant alerts on your device</p>
              </div>
              <div className="w-2 h-2 bg-gaming-accent rounded-full animate-pulse-glow"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WishlistSection;