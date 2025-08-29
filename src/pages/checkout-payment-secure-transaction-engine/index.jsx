import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import OrderSummary from './components/OrderSummary';
import PaymentMethods from './components/PaymentMethods';
import AccountVerification from './components/AccountVerification';
import ProgressIndicator from './components/ProgressIndicator';
import LiveChatWidget from './components/LiveChatWidget';
import TrustSignals from './components/TrustSignals';

const CheckoutPaymentSecureTransactionEngine = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [accountVerified, setAccountVerified] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Mock order data
  const orderData = {
    game: {
      name: "Mobile Legends: Bang Bang",
      platform: "Mobile",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=400&fit=crop"
    },
    topUpAmount: {
      amount: "2180",
      currency: "Diamonds",
      description: "Weekly Diamond Pass + Bonus"
    },
    originalPrice: 49.99,
    discount: 5.00,
    finalPrice: 44.99,
    deliveryTime: "2-5 minutes"
  };

  const steps = [
    {
      id: 'account',
      title: 'Account',
      description: 'Verify details',
      icon: 'User'
    },
    {
      id: 'payment',
      title: 'Payment',
      description: 'Choose method',
      icon: 'CreditCard'
    },
    {
      id: 'confirmation',
      title: 'Confirmation',
      description: 'Complete order',
      icon: 'CheckCircle'
    }
  ];

  const handleAccountVerification = (accountDetails) => {
    setIsVerifying(true);
    
    // Simulate verification process
    setTimeout(() => {
      setIsVerifying(false);
      setAccountVerified(true);
      setCurrentStep(1);
    }, 2000);
  };

  const handlePaymentSubmit = () => {
    if (!accountVerified) {
      alert('Please verify your account first');
      return;
    }

    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setCurrentStep(2);
      setShowSuccessModal(true);
    }, 3000);
  };

  const handleOrderComplete = () => {
    setShowSuccessModal(false);
    navigate('/order-tracking-real-time-status-hub');
  };

  const handleEditOrder = () => {
    navigate('/individual-game-page-top-up-command-center');
  };

  // Auto-scroll to top on step change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Secure <span className="text-holographic">Checkout</span>
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Complete your purchase with confidence. Your transaction is protected by enterprise-grade security.
            </p>
          </div>

          {/* Progress Indicator */}
          <ProgressIndicator currentStep={currentStep} steps={steps} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Account Verification Step */}
              {currentStep === 0 && (
                <AccountVerification
                  gameData={orderData?.game}
                  onVerificationComplete={handleAccountVerification}
                  isVerifying={isVerifying}
                />
              )}

              {/* Payment Method Step */}
              {currentStep >= 1 && (
                <PaymentMethods
                  selectedMethod={selectedPaymentMethod}
                  onMethodSelect={setSelectedPaymentMethod}
                  onPaymentSubmit={handlePaymentSubmit}
                  isProcessing={isProcessing}
                />
              )}

              {/* Express Checkout Options */}
              {currentStep === 1 && (
                <div className="bg-card rounded-lg border border-border p-6 gaming-card">
                  <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
                    <Icon name="Zap" size={20} className="mr-2 text-gaming-accent" />
                    Express Checkout
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Button
                      variant="outline"
                      size="lg"
                      fullWidth
                      iconName="Smartphone"
                      iconPosition="left"
                      className="justify-center"
                    >
                      Apple Pay
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      fullWidth
                      iconName="Smartphone"
                      iconPosition="left"
                      className="justify-center"
                    >
                      Google Pay
                    </Button>
                  </div>
                  
                  <div className="mt-4 text-center">
                    <p className="text-sm text-text-muted">
                      One-click checkout with saved payment methods
                    </p>
                  </div>
                </div>
              )}

              {/* Trust Signals */}
              <TrustSignals />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Order Summary */}
              <OrderSummary
                orderData={orderData}
                onEdit={handleEditOrder}
              />

              {/* Support Contact */}
              <div className="bg-card rounded-lg border border-border p-6 gaming-card">
                <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
                  <Icon name="Headphones" size={20} className="mr-2 text-gaming-accent" />
                  Need Help?
                </h3>
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-sm">
                    <Icon name="MessageCircle" size={16} className="text-accent" />
                    <span className="text-text-secondary">Live Chat Support</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm">
                    <Icon name="Mail" size={16} className="text-accent" />
                    <span className="text-text-secondary">support@nugrastore.com</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm">
                    <Icon name="Phone" size={16} className="text-accent" />
                    <span className="text-text-secondary">+1 (555) 123-4567</span>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-gaming-accent/10 rounded-lg border border-gaming-accent/20">
                  <div className="flex items-center space-x-2">
                    <Icon name="Clock" size={16} className="text-gaming-accent" />
                    <span className="text-sm font-medium text-gaming-accent">24/7 Support</span>
                  </div>
                  <p className="text-xs text-text-secondary mt-1">
                    Average response time: 30 seconds
                  </p>
                </div>
              </div>

              {/* Security Badges */}
              <div className="bg-card rounded-lg border border-border p-6 gaming-card">
                <h3 className="text-lg font-semibold text-text-primary mb-4">
                  Security Certifications
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-surface/30 rounded-lg">
                    <Icon name="Shield" size={24} className="text-gaming-accent mx-auto mb-2" />
                    <p className="text-xs font-medium text-text-primary">SSL Secured</p>
                  </div>
                  <div className="text-center p-3 bg-surface/30 rounded-lg">
                    <Icon name="Lock" size={24} className="text-gaming-accent mx-auto mb-2" />
                    <p className="text-xs font-medium text-text-primary">PCI Compliant</p>
                  </div>
                  <div className="text-center p-3 bg-surface/30 rounded-lg">
                    <Icon name="ShieldCheck" size={24} className="text-gaming-accent mx-auto mb-2" />
                    <p className="text-xs font-medium text-text-primary">Verified Secure</p>
                  </div>
                  <div className="text-center p-3 bg-surface/30 rounded-lg">
                    <Icon name="Award" size={24} className="text-gaming-accent mx-auto mb-2" />
                    <p className="text-xs font-medium text-text-primary">Trusted Partner</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-lg border border-border p-8 max-w-md w-full gaming-card gaming-glow">
            <div className="text-center">
              <div className="w-16 h-16 bg-gaming-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="CheckCircle" size={32} className="text-gaming-accent" />
              </div>
              
              <h3 className="text-xl font-bold text-text-primary mb-2">
                Payment Successful!
              </h3>
              
              <p className="text-text-secondary mb-6">
                Your {orderData?.topUpAmount?.amount} {orderData?.topUpAmount?.currency} will be delivered to your {orderData?.game?.name} account within {orderData?.deliveryTime}.
              </p>

              <div className="bg-surface/30 rounded-lg p-4 mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-text-secondary">Order ID</span>
                  <span className="text-sm font-mono text-text-primary">#NG-{Date.now()?.toString()?.slice(-6)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Amount Paid</span>
                  <span className="text-sm font-semibold text-accent">${orderData?.finalPrice?.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-3">
                <Button
                  variant="default"
                  size="lg"
                  fullWidth
                  onClick={handleOrderComplete}
                  iconName="Package"
                  iconPosition="left"
                  className="gaming-glow-hover"
                >
                  Track Your Order
                </Button>
                
                <Button
                  variant="outline"
                  size="lg"
                  fullWidth
                  onClick={() => navigate('/homepage-gaming-e-commerce-hub')}
                  iconName="Home"
                  iconPosition="left"
                >
                  Continue Shopping
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Live Chat Widget */}
      <LiveChatWidget />
      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-sm text-text-muted">
              © {new Date()?.getFullYear()} Nugra Store. All rights reserved. | 
              <span className="text-gaming-accent ml-1">Secure payments powered by industry-leading encryption</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CheckoutPaymentSecureTransactionEngine;