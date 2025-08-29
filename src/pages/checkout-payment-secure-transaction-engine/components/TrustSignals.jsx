import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const testimonials = [
    {
      id: 1,
      name: "Alex Chen",
      game: "Mobile Legends",
      content: "Super fast delivery! Got my diamonds in under 2 minutes. Will definitely use again.",
      rating: 5,
      verified: true,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Sarah Johnson",
      game: "PUBG Mobile",
      content: "Secure payment and instant UC delivery. Great customer service too!",
      rating: 5,
      verified: true,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Mike Rodriguez",
      game: "Free Fire",
      content: "Been using Nugra for months. Never had any issues. Highly recommended!",
      rating: 5,
      verified: true,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
    }
  ];

  const securityFeatures = [
    {
      icon: 'Shield',
      title: '256-bit SSL Encryption',
      description: 'Bank-level security for all transactions'
    },
    {
      icon: 'Lock',
      title: 'PCI DSS Compliant',
      description: 'Certified secure payment processing'
    },
    {
      icon: 'ShieldCheck',
      title: 'Fraud Protection',
      description: '24/7 monitoring and protection'
    },
    {
      icon: 'Zap',
      title: 'Instant Delivery',
      description: 'Credits delivered within minutes'
    }
  ];

  const stats = [
    { label: 'Happy Customers', value: '500K+', icon: 'Users' },
    { label: 'Successful Transactions', value: '2M+', icon: 'CreditCard' },
    { label: 'Games Supported', value: '100+', icon: 'Gamepad2' },
    { label: 'Average Rating', value: '4.9/5', icon: 'Star' }
  ];

  return (
    <div className="space-y-6">
      {/* Security Features */}
      <div className="bg-card rounded-lg border border-border p-6 gaming-card">
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
          <Icon name="Shield" size={20} className="mr-2 text-gaming-accent" />
          Security & Trust
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {securityFeatures?.map((feature, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-surface/30 rounded-lg">
              <div className="w-8 h-8 bg-gaming-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Icon name={feature?.icon} size={16} className="text-gaming-accent" />
              </div>
              <div>
                <p className="font-medium text-text-primary text-sm">{feature?.title}</p>
                <p className="text-xs text-text-secondary">{feature?.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Customer Testimonials */}
      <div className="bg-card rounded-lg border border-border p-6 gaming-card">
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
          <Icon name="MessageSquare" size={20} className="mr-2 text-gaming-accent" />
          What Gamers Say
        </h3>
        
        <div className="space-y-4">
          {testimonials?.map((testimonial) => (
            <div key={testimonial?.id} className="p-4 bg-surface/30 rounded-lg border border-border/50">
              <div className="flex items-start space-x-3">
                <img
                  src={testimonial?.avatar}
                  alt={testimonial?.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-text-primary text-sm">{testimonial?.name}</span>
                    {testimonial?.verified && (
                      <div className="flex items-center space-x-1">
                        <Icon name="ShieldCheck" size={12} className="text-gaming-accent" />
                        <span className="text-xs text-gaming-accent">Verified</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="flex space-x-1">
                      {[...Array(testimonial?.rating)]?.map((_, i) => (
                        <Icon key={i} name="Star" size={12} className="text-conversion-cta fill-current" />
                      ))}
                    </div>
                    <span className="text-xs text-text-muted">• {testimonial?.game}</span>
                  </div>
                  <p className="text-sm text-text-secondary">{testimonial?.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Trust Statistics */}
      <div className="bg-card rounded-lg border border-border p-6 gaming-card">
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
          <Icon name="TrendingUp" size={20} className="mr-2 text-gaming-accent" />
          Trusted by Gamers Worldwide
        </h3>
        
        <div className="grid grid-cols-2 gap-4">
          {stats?.map((stat, index) => (
            <div key={index} className="text-center p-3 bg-surface/30 rounded-lg">
              <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-2">
                <Icon name={stat?.icon} size={16} className="text-accent" />
              </div>
              <p className="text-lg font-bold text-accent">{stat?.value}</p>
              <p className="text-xs text-text-secondary">{stat?.label}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Money Back Guarantee */}
      <div className="bg-gradient-to-r from-gaming-accent/10 to-accent/10 rounded-lg border border-gaming-accent/20 p-6">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gaming-accent/20 rounded-full flex items-center justify-center">
            <Icon name="ShieldCheck" size={24} className="text-gaming-accent" />
          </div>
          <div>
            <h4 className="font-semibold text-text-primary">100% Money Back Guarantee</h4>
            <p className="text-sm text-text-secondary">If your credits don't arrive within 15 minutes, we'll refund your money instantly.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustSignals;