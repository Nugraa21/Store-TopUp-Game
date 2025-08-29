import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AccountVerification = ({ gameData, onVerificationComplete, isVerifying }) => {
  const [accountDetails, setAccountDetails] = useState({
    gameId: '',
    serverId: '',
    username: ''
  });

  const [showHelp, setShowHelp] = useState(false);

  const handleInputChange = (field, value) => {
    setAccountDetails(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleVerify = () => {
    onVerificationComplete(accountDetails);
  };

  const isFormValid = accountDetails?.gameId && accountDetails?.serverId && accountDetails?.username;

  return (
    <div className="bg-card rounded-lg border border-border p-6 gaming-card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">Account Verification</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowHelp(!showHelp)}
          iconName="HelpCircle"
          iconPosition="left"
        >
          Help
        </Button>
      </div>
      {/* Help Section */}
      {showHelp && (
        <div className="mb-6 p-4 bg-surface/30 rounded-lg border border-border/50">
          <h4 className="font-medium text-text-primary mb-3 flex items-center">
            <Icon name="Info" size={16} className="mr-2 text-accent" />
            How to find your account details
          </h4>
          <div className="space-y-3 text-sm text-text-secondary">
            <div>
              <p className="font-medium text-text-primary">Game ID (User ID):</p>
              <p>Go to your game profile → Settings → Account Info. Look for "User ID" or "Player ID"</p>
            </div>
            <div>
              <p className="font-medium text-text-primary">Server ID:</p>
              <p>Check the server selection screen when you start the game. Usually displayed as "Server 1001" or similar</p>
            </div>
            <div>
              <p className="font-medium text-text-primary">Username:</p>
              <p>Your in-game display name or character name</p>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-gaming-accent/10 rounded-lg border border-gaming-accent/20">
            <div className="flex items-start space-x-2">
              <Icon name="AlertTriangle" size={16} className="text-gaming-accent mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-gaming-accent">Important:</p>
                <p className="text-text-secondary">Double-check your details. Incorrect information may delay delivery or result in failed transactions.</p>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Account Form */}
      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Game ID (User ID) *
          </label>
          <input
            type="text"
            placeholder="e.g., 123456789"
            value={accountDetails?.gameId}
            onChange={(e) => handleInputChange('gameId', e?.target?.value)}
            className="w-full px-4 py-3 bg-input border border-border rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
          />
          <p className="text-xs text-text-muted mt-1">
            Your unique player identifier in {gameData?.name}
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Server ID *
          </label>
          <input
            type="text"
            placeholder="e.g., 1001"
            value={accountDetails?.serverId}
            onChange={(e) => handleInputChange('serverId', e?.target?.value)}
            className="w-full px-4 py-3 bg-input border border-border rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
          />
          <p className="text-xs text-text-muted mt-1">
            The server where your character is located
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Username/Character Name *
          </label>
          <input
            type="text"
            placeholder="e.g., GamerPro123"
            value={accountDetails?.username}
            onChange={(e) => handleInputChange('username', e?.target?.value)}
            className="w-full px-4 py-3 bg-input border border-border rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
          />
          <p className="text-xs text-text-muted mt-1">
            Your in-game display name or character name
          </p>
        </div>
      </div>
      {/* Verification Status */}
      <div className="mb-6">
        {isVerifying ? (
          <div className="flex items-center space-x-3 p-4 bg-accent/10 rounded-lg border border-accent/20">
            <div className="w-5 h-5 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
            <div>
              <p className="font-medium text-accent">Verifying Account...</p>
              <p className="text-sm text-text-secondary">Please wait while we validate your account details</p>
            </div>
          </div>
        ) : (
          <div className="flex items-center space-x-3 p-4 bg-surface/30 rounded-lg border border-border/50">
            <Icon name="Shield" size={20} className="text-text-muted" />
            <div>
              <p className="font-medium text-text-primary">Account Not Verified</p>
              <p className="text-sm text-text-secondary">Click verify to validate your account details</p>
            </div>
          </div>
        )}
      </div>
      {/* Verify Button */}
      <Button
        variant="outline"
        size="lg"
        fullWidth
        disabled={!isFormValid}
        loading={isVerifying}
        onClick={handleVerify}
        iconName="ShieldCheck"
        iconPosition="left"
      >
        {isVerifying ? 'Verifying...' : 'Verify Account'}
      </Button>
      {/* Security Note */}
      <div className="mt-4 p-3 bg-gaming-accent/5 rounded-lg border border-gaming-accent/10">
        <div className="flex items-start space-x-2">
          <Icon name="Lock" size={16} className="text-gaming-accent mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-gaming-accent">Your Privacy is Protected</p>
            <p className="text-text-secondary">We only use your account details to deliver your purchase. Your information is encrypted and never shared.</p>
          </div>
        </div>
      </div>
      {/* Example Format */}
      <div className="mt-4 text-center">
        <button
          onClick={() => setShowHelp(!showHelp)}
          className="text-xs text-accent hover:text-accent/80 transition-colors duration-200"
        >
          Need help finding your account details? Click here
        </button>
      </div>
    </div>
  );
};

export default AccountVerification;