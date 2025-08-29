import React from 'react';
import Icon from '../../../components/AppIcon';


const PaymentMethods = () => {
  const paymentMethods = [
    {
      id: 'visa',
      name: 'Visa',
      icon: 'CreditCard',
      type: 'card',
      processingTime: 'Instant'
    },
    {
      id: 'mastercard',
      name: 'Mastercard',
      icon: 'CreditCard',
      type: 'card',
      processingTime: 'Instant'
    },
    {
      id: 'paypal',
      name: 'PayPal',
      icon: 'Wallet',
      type: 'digital',
      processingTime: 'Instant'
    },
    {
      id: 'applepay',
      name: 'Apple Pay',
      icon: 'Smartphone',
      type: 'digital',
      processingTime: 'Instant'
    },
    {
      id: 'googlepay',
      name: 'Google Pay',
      icon: 'Smartphone',
      type: 'digital',
      processingTime: 'Instant'
    },
    {
      id: 'crypto',
      name: 'Cryptocurrency',
      icon: 'Bitcoin',
      type: 'crypto',
      processingTime: '5-10 min'
    }
  ];

  const securityFeatures = [
    {
      icon: 'Shield',
      title: 'SSL Encrypted',
      description: '256-bit encryption'
    },
    {
      icon: 'Lock',
      title: 'PCI Compliant',
      description: 'Secure payments'
    },
    {
      icon: 'Eye',
      title: 'Fraud Protection',
      description: '24/7 monitoring'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Payment Methods</h2>
        <div className="flex items-center gap-2 text-sm text-gaming-accent">
          <Icon name="Shield" size={16} />
          <span className="font-gaming">100% Secure</span>
        </div>
      </div>
      {/* Payment Methods Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {paymentMethods?.map((method) => (
          <div
            key={method?.id}
            className="p-4 bg-card border border-border rounded-lg hover:border-accent/50 transition-all duration-300 cursor-pointer group"
          >
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 bg-accent/20 rounded-lg flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                <Icon name={method?.icon} size={24} className="text-accent" />
              </div>
              <h3 className="text-white font-medium text-sm mb-1">{method?.name}</h3>
              <p className="text-text-secondary text-xs">{method?.processingTime}</p>
            </div>
          </div>
        ))}
      </div>
      {/* Security Features */}
      <div className="p-6 bg-surface rounded-xl border border-border">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Icon name="ShieldCheck" size={20} className="text-gaming-accent" />
          Security & Trust
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {securityFeatures?.map((feature, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gaming-accent/20 rounded-lg flex items-center justify-center">
                <Icon name={feature?.icon} size={18} className="text-gaming-accent" />
              </div>
              <div>
                <h4 className="text-white font-medium text-sm">{feature?.title}</h4>
                <p className="text-text-secondary text-xs">{feature?.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-text-secondary text-sm text-center">
            Your payment information is encrypted and never stored on our servers. 
            <span className="text-accent"> Learn more about our security practices</span>
          </p>
        </div>
      </div>
      {/* Processing Time Info */}
      <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
        <div className="flex items-center gap-3">
          <Icon name="Clock" size={20} className="text-accent" />
          <div>
            <h4 className="text-accent font-semibold">Lightning Fast Delivery</h4>
            <p className="text-text-secondary text-sm">
              Most payments process instantly. Credits delivered to your game account within 2 minutes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethods;