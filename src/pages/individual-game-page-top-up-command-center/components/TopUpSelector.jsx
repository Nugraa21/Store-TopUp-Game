import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TopUpSelector = ({ topUpOptions, onSelectOption }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [selectedQuantity, setSelectedQuantity] = useState(1);

  const handleSelectOption = (option) => {
    setSelectedOption(option);
    onSelectOption({ ...option, quantity: selectedQuantity });
  };

  const handleQuantityChange = (change) => {
    const newQuantity = Math.max(1, selectedQuantity + change);
    setSelectedQuantity(newQuantity);
    if (selectedOption) {
      onSelectOption({ ...selectedOption, quantity: newQuantity });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Select Top-up Amount</h2>
        <div className="flex items-center gap-2 text-sm text-text-secondary">
          <div className="w-2 h-2 bg-gaming-accent rounded-full animate-pulse-glow"></div>
          <span className="font-gaming">Real-time Pricing</span>
        </div>
      </div>
      {/* Top-up Options Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {topUpOptions?.map((option) => (
          <div
            key={option?.id}
            onClick={() => handleSelectOption(option)}
            className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 gaming-card-hover ${
              selectedOption?.id === option?.id
                ? 'border-accent bg-accent/10 gaming-glow' :'border-border bg-card hover:border-accent/50'
            }`}
          >
            {/* Popular Badge */}
            {option?.isPopular && (
              <div className="absolute -top-2 -right-2 px-3 py-1 bg-gaming-accent text-primary text-xs font-bold rounded-full">
                POPULAR
              </div>
            )}

            {/* Bonus Badge */}
            {option?.bonusPercentage > 0 && (
              <div className="absolute -top-2 -left-2 px-3 py-1 bg-conversion-cta text-conversion-cta-foreground text-xs font-bold rounded-full">
                +{option?.bonusPercentage}% BONUS
              </div>
            )}

            <div className="text-center">
              {/* Currency Icon */}
              <div className="w-16 h-16 mx-auto mb-4 bg-accent/20 rounded-full flex items-center justify-center">
                <Icon name="Coins" size={32} className="text-accent" />
              </div>

              {/* Amount */}
              <h3 className="text-xl font-bold text-white mb-2">
                {option?.amount?.toLocaleString()} {option?.currency}
              </h3>

              {/* Bonus Amount */}
              {option?.bonusAmount > 0 && (
                <p className="text-gaming-accent text-sm mb-2">
                  + {option?.bonusAmount?.toLocaleString()} Bonus
                </p>
              )}

              {/* Price */}
              <div className="mb-4">
                <span className="text-2xl font-bold text-white">${option?.price}</span>
                {option?.originalPrice > option?.price && (
                  <span className="text-text-muted line-through ml-2">
                    ${option?.originalPrice}
                  </span>
                )}
              </div>

              {/* Value Indicator */}
              <div className="text-xs text-text-secondary">
                ${(option?.price / option?.amount * 1000)?.toFixed(2)} per 1K {option?.currency}
              </div>
            </div>

            {/* Selection Indicator */}
            {selectedOption?.id === option?.id && (
              <div className="absolute top-4 right-4 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                <Icon name="Check" size={16} className="text-primary" />
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Quantity Selector */}
      {selectedOption && (
        <div className="p-6 bg-surface rounded-xl border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Quantity</h3>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuantityChange(-1)}
                disabled={selectedQuantity <= 1}
              >
                <Icon name="Minus" size={16} />
              </Button>
              <span className="text-xl font-bold text-white min-w-[3rem] text-center">
                {selectedQuantity}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuantityChange(1)}
              >
                <Icon name="Plus" size={16} />
              </Button>
            </div>
          </div>

          {/* Total Calculation */}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-text-secondary">
              <span>Unit Price:</span>
              <span>${selectedOption?.price}</span>
            </div>
            <div className="flex justify-between text-text-secondary">
              <span>Quantity:</span>
              <span>×{selectedQuantity}</span>
            </div>
            <div className="border-t border-border pt-2 flex justify-between text-white font-semibold text-lg">
              <span>Total:</span>
              <span>${(selectedOption?.price * selectedQuantity)?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gaming-accent text-sm">
              <span>Total Credits:</span>
              <span>
                {((selectedOption?.amount + selectedOption?.bonusAmount) * selectedQuantity)?.toLocaleString()} {selectedOption?.currency}
              </span>
            </div>
          </div>
        </div>
      )}
      {/* Bulk Discount Info */}
      <div className="p-4 bg-conversion-cta/10 border border-conversion-cta/20 rounded-lg">
        <div className="flex items-start gap-3">
          <Icon name="Gift" size={20} className="text-conversion-cta mt-0.5" />
          <div>
            <h4 className="text-conversion-cta font-semibold mb-1">Bulk Purchase Discounts</h4>
            <p className="text-text-secondary text-sm">
              Buy 3+ items: 5% off • Buy 5+ items: 10% off • Buy 10+ items: 15% off
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopUpSelector;