import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PaymentMethods = ({ selectedMethod, onMethodSelect, onPaymentSubmit, isProcessing }) => {
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  const paymentMethods = [
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: 'CreditCard',
      description: 'Visa, Mastercard, American Express',
      processingTime: 'Instant',
      popular: true
    },
    {
      id: 'paypal',
      name: 'PayPal',
      icon: 'Wallet',
      description: 'Pay with your PayPal account',
      processingTime: 'Instant',
      popular: false
    },
    {
      id: 'apple-pay',
      name: 'Apple Pay',
      icon: 'Smartphone',
      description: 'Touch ID or Face ID',
      processingTime: 'Instant',
      popular: false
    },
    {
      id: 'google-pay',
      name: 'Google Pay',
      icon: 'Smartphone',
      description: 'Pay with Google',
      processingTime: 'Instant',
      popular: false
    },
    {
      id: 'crypto',
      name: 'Cryptocurrency',
      icon: 'Bitcoin',
      description: 'Bitcoin, Ethereum, USDT',
      processingTime: '5-15 minutes',
      popular: false
    }
  ];

  const handleCardInputChange = (field, value) => {
    setCardDetails(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const formatCardNumber = (value) => {
    return value?.replace(/\s/g, '')?.replace(/(.{4})/g, '$1 ')?.trim();
  };

  const formatExpiry = (value) => {
    return value?.replace(/\D/g, '')?.replace(/(\d{2})(\d)/, '$1/$2');
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 gaming-card">
      <h3 className="text-lg font-semibold text-text-primary mb-6">Payment Method</h3>
      {/* Payment Method Selection */}
      <div className="space-y-3 mb-6">
        {paymentMethods?.map((method) => (
          <div
            key={method?.id}
            onClick={() => onMethodSelect(method?.id)}
            className={`relative p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
              selectedMethod === method?.id
                ? 'border-accent bg-accent/5 gaming-glow' :'border-border hover:border-accent/50 hover:bg-surface/30'
            }`}
          >
            <div className="flex items-center space-x-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                selectedMethod === method?.id ? 'bg-accent text-accent-foreground' : 'bg-surface text-text-secondary'
              }`}>
                <Icon name={method?.icon} size={20} />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-text-primary">{method?.name}</span>
                  {method?.popular && (
                    <span className="px-2 py-0.5 bg-gaming-accent text-primary text-xs rounded-full font-medium">
                      Popular
                    </span>
                  )}
                </div>
                <p className="text-sm text-text-secondary">{method?.description}</p>
                <p className="text-xs text-text-muted mt-1">Processing: {method?.processingTime}</p>
              </div>

              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                selectedMethod === method?.id
                  ? 'border-accent bg-accent' :'border-border'
              }`}>
                {selectedMethod === method?.id && (
                  <div className="w-2 h-2 bg-accent-foreground rounded-full"></div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Card Details Form */}
      {selectedMethod === 'card' && (
        <div className="space-y-4 mb-6 p-4 bg-surface/30 rounded-lg border border-border/50">
          <h4 className="font-medium text-text-primary mb-3">Card Details</h4>
          
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Card Number
            </label>
            <input
              type="text"
              placeholder="1234 5678 9012 3456"
              value={formatCardNumber(cardDetails?.number)}
              onChange={(e) => handleCardInputChange('number', e?.target?.value?.replace(/\s/g, ''))}
              maxLength="19"
              className="w-full px-4 py-3 bg-input border border-border rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Expiry Date
              </label>
              <input
                type="text"
                placeholder="MM/YY"
                value={formatExpiry(cardDetails?.expiry)}
                onChange={(e) => handleCardInputChange('expiry', e?.target?.value)}
                maxLength="5"
                className="w-full px-4 py-3 bg-input border border-border rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                CVV
              </label>
              <input
                type="text"
                placeholder="123"
                value={cardDetails?.cvv}
                onChange={(e) => handleCardInputChange('cvv', e?.target?.value?.replace(/\D/g, ''))}
                maxLength="4"
                className="w-full px-4 py-3 bg-input border border-border rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Cardholder Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              value={cardDetails?.name}
              onChange={(e) => handleCardInputChange('name', e?.target?.value)}
              className="w-full px-4 py-3 bg-input border border-border rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            />
          </div>
        </div>
      )}
      {/* Security Features */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="flex items-center space-x-2 text-sm text-text-muted">
          <Icon name="Shield" size={16} className="text-gaming-accent" />
          <span>PCI DSS Compliant</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-text-muted">
          <Icon name="Lock" size={16} className="text-gaming-accent" />
          <span>256-bit Encryption</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-text-muted">
          <Icon name="ShieldCheck" size={16} className="text-gaming-accent" />
          <span>Fraud Protection</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-text-muted">
          <Icon name="Zap" size={16} className="text-gaming-accent" />
          <span>Instant Processing</span>
        </div>
      </div>
      {/* Payment Button */}
      <Button
        variant="default"
        size="lg"
        fullWidth
        loading={isProcessing}
        onClick={onPaymentSubmit}
        className="gaming-glow-hover"
        iconName="CreditCard"
        iconPosition="left"
      >
        {isProcessing ? 'Processing Payment...' : 'Complete Payment'}
      </Button>
      {/* Trust Signals */}
      <div className="mt-4 text-center">
        <p className="text-xs text-text-muted mb-2">Secured by industry-leading encryption</p>
        <div className="flex items-center justify-center space-x-4">
          <div className="flex items-center space-x-1">
            <Icon name="Shield" size={12} className="text-gaming-accent" />
            <span className="text-xs text-text-muted">SSL</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Lock" size={12} className="text-gaming-accent" />
            <span className="text-xs text-text-muted">PCI</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="ShieldCheck" size={12} className="text-gaming-accent" />
            <span className="text-xs text-text-muted">Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethods;