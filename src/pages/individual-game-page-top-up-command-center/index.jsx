import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import GameHeader from './components/GameHeader';
import TopUpSelector from './components/TopUpSelector';
import PaymentMethods from './components/PaymentMethods';
import DeliveryPromise from './components/DeliveryPromise';
import UserReviews from './components/UserReviews';
import GameFAQ from './components/GameFAQ';
import AccountVerification from './components/AccountVerification';
import RelatedGames from './components/RelatedGames';
import PurchaseFlow from './components/PurchaseFlow';

const IndividualGamePage = () => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [verifiedAccount, setVerifiedAccount] = useState(null);
  const [activeTab, setActiveTab] = useState('topup');

  // Mock game data
  const gameData = {
    id: 'mobile-legends',
    name: 'Mobile Legends: Bang Bang',
    description: `Experience the ultimate MOBA battle with over 100 unique heroes. Join millions of players worldwide in epic 5v5 battles, climb the ranks, and become a legend in the Land of Dawn.`,
    icon: 'https://images.unsplash.com/photo-1556438064-2d7646166914?w=200&h=200&fit=crop',
    backgroundImage: 'https://images.unsplash.com/photo-1556438064-2d7646166914?w=1200&h=600&fit=crop',
    playerCount: '500M+',
    rating: 4.7,
    platforms: ['Android', 'iOS'],
    currency: 'Diamonds'
  };

  // Mock top-up options
  const topUpOptions = [
    {
      id: 1,
      amount: 86,
      currency: 'Diamonds',
      price: 1.99,
      originalPrice: 2.49,
      bonusAmount: 0,
      bonusPercentage: 0,
      isPopular: false
    },
    {
      id: 2,
      amount: 172,
      currency: 'Diamonds',
      price: 3.99,
      originalPrice: 4.99,
      bonusAmount: 18,
      bonusPercentage: 10,
      isPopular: true
    },
    {
      id: 3,
      amount: 344,
      currency: 'Diamonds',
      price: 7.99,
      originalPrice: 9.99,
      bonusAmount: 52,
      bonusPercentage: 15,
      isPopular: false
    },
    {
      id: 4,
      amount: 706,
      currency: 'Diamonds',
      price: 15.99,
      originalPrice: 19.99,
      bonusAmount: 141,
      bonusPercentage: 20,
      isPopular: true
    },
    {
      id: 5,
      amount: 1412,
      currency: 'Diamonds',
      price: 31.99,
      originalPrice: 39.99,
      bonusAmount: 353,
      bonusPercentage: 25,
      isPopular: false
    },
    {
      id: 6,
      amount: 2901,
      currency: 'Diamonds',
      price: 63.99,
      originalPrice: 79.99,
      bonusAmount: 870,
      bonusPercentage: 30,
      isPopular: true
    }
  ];

  const tabs = [
    { id: 'topup', label: 'Top-up', icon: 'Zap' },
    { id: 'reviews', label: 'Reviews', icon: 'Star' },
    { id: 'faq', label: 'FAQ', icon: 'HelpCircle' },
    { id: 'related', label: 'Related Games', icon: 'Grid' }
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
  };

  const handleVerificationComplete = (accountData) => {
    setVerifiedAccount(accountData);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Game Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <GameHeader game={gameData} />
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Navigation Tabs */}
              <div className="flex flex-wrap gap-2 p-1 bg-surface rounded-lg border border-border">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                      activeTab === tab?.id
                        ? 'bg-accent text-accent-foreground'
                        : 'text-text-secondary hover:text-white hover:bg-surface/50'
                    }`}
                  >
                    <span className="material-icons text-sm">{tab?.icon}</span>
                    {tab?.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="space-y-8">
                {activeTab === 'topup' && (
                  <>
                    <TopUpSelector 
                      topUpOptions={topUpOptions}
                      onSelectOption={handleOptionSelect}
                    />
                    <AccountVerification 
                      gameName={gameData?.name}
                      onVerificationComplete={handleVerificationComplete}
                    />
                    <PaymentMethods />
                    <DeliveryPromise />
                  </>
                )}

                {activeTab === 'reviews' && (
                  <UserReviews gameName={gameData?.name} />
                )}

                {activeTab === 'faq' && (
                  <GameFAQ gameName={gameData?.name} />
                )}

                {activeTab === 'related' && (
                  <RelatedGames />
                )}
              </div>
            </div>

            {/* Right Column - Purchase Flow */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <PurchaseFlow 
                  selectedOption={selectedOption}
                  verifiedAccount={verifiedAccount}
                  gameName={gameData?.name}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - Additional Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="space-y-16">
            {/* Trust Indicators */}
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white mb-8">Trusted by Millions of Gamers</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-gaming-accent mb-2">2.1M+</div>
                  <div className="text-text-secondary">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-gaming-accent mb-2">99.97%</div>
                  <div className="text-text-secondary">Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-gaming-accent mb-2">1.8min</div>
                  <div className="text-text-secondary">Avg Delivery</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-gaming-accent mb-2">24/7</div>
                  <div className="text-text-secondary">Support</div>
                </div>
              </div>
            </div>

            {/* Security Badges */}
            <div className="p-8 bg-surface rounded-2xl border border-border">
              <h3 className="text-2xl font-bold text-white text-center mb-8">Your Security is Our Priority</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gaming-accent/20 rounded-full flex items-center justify-center">
                    <span className="material-icons text-gaming-accent text-2xl">security</span>
                  </div>
                  <h4 className="text-white font-semibold mb-2">SSL Encrypted</h4>
                  <p className="text-text-secondary text-sm">256-bit encryption protects all transactions</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gaming-accent/20 rounded-full flex items-center justify-center">
                    <span className="material-icons text-gaming-accent text-2xl">verified_user</span>
                  </div>
                  <h4 className="text-white font-semibold mb-2">PCI Compliant</h4>
                  <p className="text-text-secondary text-sm">Meets highest payment security standards</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gaming-accent/20 rounded-full flex items-center justify-center">
                    <span className="material-icons text-gaming-accent text-2xl">support_agent</span>
                  </div>
                  <h4 className="text-white font-semibold mb-2">24/7 Monitoring</h4>
                  <p className="text-text-secondary text-sm">Continuous fraud protection and support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="bg-primary border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-text-secondary">
            <p>&copy; {new Date()?.getFullYear()} Nugra Store. All rights reserved.</p>
            <p className="text-sm mt-2">Your trusted gaming companion for instant top-ups and secure transactions.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default IndividualGamePage;