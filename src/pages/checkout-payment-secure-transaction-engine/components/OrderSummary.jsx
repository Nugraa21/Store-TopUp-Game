import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const OrderSummary = ({ orderData, onEdit }) => {
  const { game, topUpAmount, originalPrice, discount, finalPrice, deliveryTime } = orderData;

  return (
    <div className="bg-card rounded-lg border border-border p-6 gaming-card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">Order Summary</h3>
        <button
          onClick={onEdit}
          className="text-accent hover:text-accent/80 text-sm font-medium transition-colors duration-200"
        >
          Edit
        </button>
      </div>
      {/* Game Info */}
      <div className="flex items-start space-x-4 mb-6">
        <div className="relative">
          <Image
            src={game?.image}
            alt={game?.name}
            className="w-16 h-16 rounded-lg object-cover"
          />
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-gaming-accent rounded-full flex items-center justify-center">
            <Icon name="Zap" size={10} className="text-primary" />
          </div>
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-text-primary mb-1">{game?.name}</h4>
          <p className="text-sm text-text-secondary mb-2">{game?.platform}</p>
          <div className="flex items-center space-x-2">
            <div className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full font-medium">
              {topUpAmount?.amount} {topUpAmount?.currency}
            </div>
            <div className="text-xs text-text-muted">
              {topUpAmount?.description}
            </div>
          </div>
        </div>
      </div>
      {/* Pricing Breakdown */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-text-secondary">Subtotal</span>
          <span className="text-text-primary font-medium">${originalPrice?.toFixed(2)}</span>
        </div>
        
        {discount > 0 && (
          <div className="flex justify-between items-center">
            <span className="text-text-secondary">Discount</span>
            <span className="text-success font-medium">-${discount?.toFixed(2)}</span>
          </div>
        )}
        
        <div className="flex justify-between items-center">
          <span className="text-text-secondary">Processing Fee</span>
          <span className="text-text-primary font-medium">$0.00</span>
        </div>
        
        <div className="border-t border-border pt-3">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-text-primary">Total</span>
            <span className="text-xl font-bold text-accent">${finalPrice?.toFixed(2)}</span>
          </div>
        </div>
      </div>
      {/* Delivery Info */}
      <div className="bg-surface/50 rounded-lg p-4 border border-border/50">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gaming-accent/20 rounded-full flex items-center justify-center">
            <Icon name="Clock" size={16} className="text-gaming-accent" />
          </div>
          <div>
            <p className="text-sm font-medium text-text-primary">Instant Delivery</p>
            <p className="text-xs text-text-secondary">Credits delivered within {deliveryTime}</p>
          </div>
        </div>
      </div>
      {/* Security Badge */}
      <div className="mt-4 flex items-center justify-center space-x-2 text-xs text-text-muted">
        <Icon name="Shield" size={14} className="text-gaming-accent" />
        <span>256-bit SSL Encrypted</span>
      </div>
    </div>
  );
};

export default OrderSummary;