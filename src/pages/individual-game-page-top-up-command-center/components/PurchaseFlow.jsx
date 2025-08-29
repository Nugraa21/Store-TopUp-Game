import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PurchaseFlow = ({ selectedOption, verifiedAccount, gameName }) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [orderSummary, setOrderSummary] = useState(null);

  const steps = [
    { id: 1, title: 'Select Amount', icon: 'Coins', completed: !!selectedOption },
    { id: 2, title: 'Verify Account', icon: 'Shield', completed: !!verifiedAccount },
    { id: 3, title: 'Review Order', icon: 'FileText', completed: false },
    { id: 4, title: 'Payment', icon: 'CreditCard', completed: false }
  ];

  const handleProceedToCheckout = () => {
    if (!selectedOption || !verifiedAccount) return;

    const order = {
      game: gameName,
      playerID: verifiedAccount?.playerID,
      playerName: verifiedAccount?.playerName,
      serverRegion: verifiedAccount?.serverRegion,
      package: selectedOption,
      totalAmount: selectedOption?.price * selectedOption?.quantity,
      totalCredits: (selectedOption?.amount + selectedOption?.bonusAmount) * selectedOption?.quantity,
      orderID: `NUG-${Date.now()}`,
      timestamp: new Date()?.toISOString()
    };

    setOrderSummary(order);
    navigate('/checkout-payment-secure-transaction-engine', { 
      state: { orderData: order } 
    });
  };

  const canProceed = selectedOption && verifiedAccount;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Purchase Summary</h2>
        <div className="flex items-center gap-2 text-sm text-gaming-accent">
          <div className="w-2 h-2 bg-gaming-accent rounded-full animate-pulse-glow"></div>
          <span className="font-gaming">Secure Checkout</span>
        </div>
      </div>
      {/* Progress Steps */}
      <div className="p-6 bg-surface rounded-xl border border-border">
        <div className="flex items-center justify-between mb-6">
          {steps?.map((step, index) => (
            <div key={step?.id} className="flex items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                step?.completed 
                  ? 'bg-gaming-accent border-gaming-accent text-primary' 
                  : currentStep === step?.id
                  ? 'border-accent text-accent' :'border-border text-text-secondary'
              }`}>
                {step?.completed ? (
                  <Icon name="Check" size={20} />
                ) : (
                  <Icon name={step?.icon} size={20} />
                )}
              </div>
              {index < steps?.length - 1 && (
                <div className={`w-16 h-px mx-4 ${
                  step?.completed ? 'bg-gaming-accent' : 'bg-border'
                }`}></div>
              )}
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <h3 className="text-white font-semibold mb-1">
            {steps?.find(s => s?.id === currentStep)?.title || 'Complete'}
          </h3>
          <p className="text-text-secondary text-sm">
            Step {currentStep} of {steps?.length}
          </p>
        </div>
      </div>
      {/* Order Summary */}
      {canProceed && (
        <div className="p-6 bg-card rounded-xl border border-border">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Icon name="FileText" size={20} className="text-accent" />
            Order Summary
          </h3>
          
          <div className="space-y-4">
            {/* Game Info */}
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <h4 className="text-white font-medium">{gameName}</h4>
                <p className="text-text-secondary text-sm">
                  Player: {verifiedAccount?.playerName} (ID: {verifiedAccount?.playerID})
                </p>
              </div>
              <div className="trust-badge">
                <Icon name="ShieldCheck" size={14} />
                <span>Verified</span>
              </div>
            </div>

            {/* Package Details */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Package:</span>
                <span className="text-white font-medium">
                  {selectedOption?.amount?.toLocaleString()} {selectedOption?.currency}
                </span>
              </div>
              
              {selectedOption?.bonusAmount > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Bonus:</span>
                  <span className="text-gaming-accent font-medium">
                    +{selectedOption?.bonusAmount?.toLocaleString()} {selectedOption?.currency}
                  </span>
                </div>
              )}
              
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Quantity:</span>
                <span className="text-white font-medium">×{selectedOption?.quantity}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Unit Price:</span>
                <span className="text-white font-medium">${selectedOption?.price}</span>
              </div>
            </div>

            {/* Total */}
            <div className="pt-4 border-t border-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-lg font-semibold text-white">Total Credits:</span>
                <span className="text-lg font-bold text-gaming-accent">
                  {((selectedOption?.amount + selectedOption?.bonusAmount) * selectedOption?.quantity)?.toLocaleString()} {selectedOption?.currency}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold text-white">Total Amount:</span>
                <span className="text-2xl font-bold text-white">
                  ${(selectedOption?.price * selectedOption?.quantity)?.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Delivery Information */}
      <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
        <div className="flex items-center gap-3">
          <Icon name="Zap" size={20} className="text-accent" />
          <div>
            <h4 className="text-accent font-semibold">Instant Delivery Promise</h4>
            <p className="text-text-secondary text-sm">
              Your credits will be delivered to your game account within 2 minutes of payment confirmation.
            </p>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          variant="outline"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex-1"
        >
          <Icon name="ArrowUp" size={16} className="mr-2" />
          Modify Selection
        </Button>
        
        <Button
          variant="default"
          onClick={handleProceedToCheckout}
          disabled={!canProceed}
          className="flex-1 gaming-glow-hover"
        >
          <Icon name="CreditCard" size={16} className="mr-2" />
          Proceed to Checkout
        </Button>
      </div>
      {/* Security Assurance */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex items-center gap-3 p-4 bg-surface rounded-lg">
          <Icon name="Shield" size={20} className="text-gaming-accent" />
          <div>
            <h4 className="text-white font-medium text-sm">SSL Encrypted</h4>
            <p className="text-text-secondary text-xs">256-bit security</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 p-4 bg-surface rounded-lg">
          <Icon name="RefreshCw" size={20} className="text-gaming-accent" />
          <div>
            <h4 className="text-white font-medium text-sm">Money Back</h4>
            <p className="text-text-secondary text-xs">100% guarantee</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 p-4 bg-surface rounded-lg">
          <Icon name="Clock" size={20} className="text-gaming-accent" />
          <div>
            <h4 className="text-white font-medium text-sm">24/7 Support</h4>
            <p className="text-text-secondary text-xs">Always here to help</p>
          </div>
        </div>
      </div>
      {/* Recent Activity */}
      <div className="p-4 bg-surface rounded-lg">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-3 h-3 bg-gaming-accent rounded-full animate-pulse-glow"></div>
          <h4 className="text-white font-medium">Recent Activity</h4>
        </div>
        <div className="space-y-2 text-sm text-text-secondary">
          <div className="flex justify-between">
            <span>Order completed for {gameName}</span>
            <span className="text-gaming-accent font-gaming">2 min ago</span>
          </div>
          <div className="flex justify-between">
            <span>Payment processed successfully</span>
            <span className="text-gaming-accent font-gaming">5 min ago</span>
          </div>
          <div className="flex justify-between">
            <span>New customer verification</span>
            <span className="text-gaming-accent font-gaming">8 min ago</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseFlow;