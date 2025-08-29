import React from 'react';
import Icon from '../../../components/AppIcon';

const DeliveryPromise = () => {
  const deliverySteps = [
    {
      step: 1,
      title: 'Payment Confirmed',
      description: 'Secure payment processing',
      time: '< 30 seconds',
      icon: 'CreditCard'
    },
    {
      step: 2,
      title: 'Order Processing',
      description: 'Automated system validation',
      time: '< 1 minute',
      icon: 'Settings'
    },
    {
      step: 3,
      title: 'Credits Delivered',
      description: 'Direct to your game account',
      time: '< 2 minutes',
      icon: 'Zap'
    }
  ];

  const guarantees = [
    {
      icon: 'Clock',
      title: 'Average Delivery Time',
      value: '1.8 minutes',
      description: 'Based on last 10,000 orders'
    },
    {
      icon: 'Target',
      title: 'Success Rate',
      value: '99.97%',
      description: 'Successful deliveries'
    },
    {
      icon: 'RefreshCw',
      title: 'Instant Refund',
      value: '100%',
      description: 'If delivery fails'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Delivery Promise</h2>
        <div className="trust-badge">
          <Icon name="Award" size={16} />
          <span>Guaranteed</span>
        </div>
      </div>
      {/* Delivery Process */}
      <div className="p-6 bg-surface rounded-xl border border-border">
        <h3 className="text-lg font-semibold text-white mb-6">How It Works</h3>
        
        <div className="space-y-6">
          {deliverySteps?.map((step, index) => (
            <div key={step?.step} className="flex items-start gap-4">
              {/* Step Number */}
              <div className="flex-shrink-0 w-10 h-10 bg-accent rounded-full flex items-center justify-center text-primary font-bold">
                {step?.step}
              </div>
              
              {/* Step Content */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <Icon name={step?.icon} size={18} className="text-accent" />
                  <h4 className="text-white font-semibold">{step?.title}</h4>
                  <span className="text-gaming-accent text-sm font-gaming">{step?.time}</span>
                </div>
                <p className="text-text-secondary text-sm">{step?.description}</p>
              </div>

              {/* Connection Line */}
              {index < deliverySteps?.length - 1 && (
                <div className="absolute left-[2.5rem] mt-10 w-px h-6 bg-border"></div>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Guarantees Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {guarantees?.map((guarantee, index) => (
          <div key={index} className="p-6 bg-card rounded-xl border border-border text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gaming-accent/20 rounded-full flex items-center justify-center">
              <Icon name={guarantee?.icon} size={24} className="text-gaming-accent" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">{guarantee?.value}</h3>
            <h4 className="text-gaming-accent font-semibold mb-1">{guarantee?.title}</h4>
            <p className="text-text-secondary text-sm">{guarantee?.description}</p>
          </div>
        ))}
      </div>
      {/* Live Activity Feed */}
      <div className="p-6 bg-surface rounded-xl border border-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-3 h-3 bg-gaming-accent rounded-full animate-pulse-glow"></div>
          <h3 className="text-lg font-semibold text-white">Live Delivery Activity</h3>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">Order #NUG-2024-8291 delivered</span>
            <span className="text-gaming-accent font-gaming">1.2 min ago</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">Order #NUG-2024-8290 delivered</span>
            <span className="text-gaming-accent font-gaming">1.8 min ago</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">Order #NUG-2024-8289 delivered</span>
            <span className="text-gaming-accent font-gaming">2.1 min ago</span>
          </div>
        </div>
      </div>
      {/* Emergency Support */}
      <div className="p-4 bg-error/10 border border-error/20 rounded-lg">
        <div className="flex items-center gap-3">
          <Icon name="Headphones" size={20} className="text-error" />
          <div>
            <h4 className="text-error font-semibold">Need Help?</h4>
            <p className="text-text-secondary text-sm">
              Our 24/7 support team is ready to assist if you don't receive your credits within 5 minutes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryPromise;