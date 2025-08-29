import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Image from '../../../components/AppImage';

const AccountVerification = ({ gameName, onVerificationComplete }) => {
  const [playerID, setPlayerID] = useState('');
  const [serverRegion, setServerRegion] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState(null);
  const [showHelp, setShowHelp] = useState(false);

  const serverOptions = [
    { id: 'na', name: 'North America', flag: '🇺🇸' },
    { id: 'eu', name: 'Europe', flag: '🇪🇺' },
    { id: 'asia', name: 'Asia Pacific', flag: '🌏' },
    { id: 'sea', name: 'Southeast Asia', flag: '🇸🇬' },
    { id: 'br', name: 'Brazil', flag: '🇧🇷' },
    { id: 'kr', name: 'Korea', flag: '🇰🇷' }
  ];

  const helpSteps = [
    {
      step: 1,
      title: 'Open the Game',
      description: `Launch ${gameName} on your device`,
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=300&h=200&fit=crop'
    },
    {
      step: 2,
      title: 'Go to Profile',
      description: 'Tap on your profile icon or avatar',
      image: 'https://images.unsplash.com/photo-1556438064-2d7646166914?w=300&h=200&fit=crop'
    },
    {
      step: 3,
      title: 'Find Player ID',
      description: 'Look for "Player ID", "UID", or "User ID"',
      image: 'https://images.unsplash.com/photo-1556438064-2d7646166914?w=300&h=200&fit=crop'
    },
    {
      step: 4,
      title: 'Copy the Number',
      description: 'Copy the 9-10 digit number displayed',
      image: 'https://images.unsplash.com/photo-1556438064-2d7646166914?w=300&h=200&fit=crop'
    }
  ];

  const handleVerification = async () => {
    if (!playerID || !serverRegion) return;

    setIsVerifying(true);
    setVerificationStatus(null);

    // Simulate verification process
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock verification logic
      if (playerID?.length >= 9 && playerID?.length <= 12) {
        setVerificationStatus({
          success: true,
          playerName: 'GamerPro2024',
          level: 85,
          lastActive: '2 hours ago'
        });
        onVerificationComplete?.({
          playerID,
          serverRegion,
          playerName: 'GamerPro2024'
        });
      } else {
        setVerificationStatus({
          success: false,
          error: 'Invalid Player ID format. Please check and try again.'
        });
      }
    } catch (error) {
      setVerificationStatus({
        success: false,
        error: 'Verification failed. Please try again.'
      });
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Account Verification</h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowHelp(!showHelp)}
          className="text-accent"
        >
          <Icon name="HelpCircle" size={16} className="mr-2" />
          Need Help?
        </Button>
      </div>
      <div className="p-6 bg-surface rounded-xl border border-border">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Icon name="Shield" size={24} className="text-gaming-accent" />
            <div>
              <h3 className="text-lg font-semibold text-white">Secure Account Linking</h3>
              <p className="text-text-secondary text-sm">
                We only need your Player ID to deliver credits safely to your account
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Player ID Input */}
          <div>
            <Input
              label="Player ID / UID"
              type="text"
              placeholder="Enter your 9-12 digit Player ID"
              value={playerID}
              onChange={(e) => setPlayerID(e?.target?.value?.replace(/\D/g, ''))}
              description="This is usually found in your game profile or settings"
              className="font-gaming"
            />
          </div>

          {/* Server Selection */}
          <div>
            <label className="block text-sm font-medium text-white mb-3">
              Select Server Region
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {serverOptions?.map((server) => (
                <button
                  key={server?.id}
                  onClick={() => setServerRegion(server?.id)}
                  className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                    serverRegion === server?.id
                      ? 'border-accent bg-accent/10 text-accent' :'border-border bg-card text-text-secondary hover:border-accent/50'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">{server?.flag}</div>
                    <div className="text-sm font-medium">{server?.name}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Verification Button */}
          <Button
            variant="default"
            onClick={handleVerification}
            disabled={!playerID || !serverRegion || isVerifying}
            loading={isVerifying}
            fullWidth
            className="gaming-glow-hover"
          >
            <Icon name="Search" size={16} className="mr-2" />
            {isVerifying ? 'Verifying Account...' : 'Verify Account'}
          </Button>

          {/* Verification Status */}
          {verificationStatus && (
            <div className={`p-4 rounded-lg border ${
              verificationStatus?.success
                ? 'bg-gaming-accent/10 border-gaming-accent/20' :'bg-error/10 border-error/20'
            }`}>
              {verificationStatus?.success ? (
                <div className="flex items-start gap-3">
                  <Icon name="CheckCircle" size={20} className="text-gaming-accent mt-0.5" />
                  <div>
                    <h4 className="text-gaming-accent font-semibold mb-2">Account Verified!</h4>
                    <div className="space-y-1 text-sm">
                      <p className="text-white">
                        <span className="text-text-secondary">Player Name:</span> {verificationStatus?.playerName}
                      </p>
                      <p className="text-white">
                        <span className="text-text-secondary">Level:</span> {verificationStatus?.level}
                      </p>
                      <p className="text-white">
                        <span className="text-text-secondary">Last Active:</span> {verificationStatus?.lastActive}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-3">
                  <Icon name="XCircle" size={20} className="text-error mt-0.5" />
                  <div>
                    <h4 className="text-error font-semibold mb-1">Verification Failed</h4>
                    <p className="text-text-secondary text-sm">{verificationStatus?.error}</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      {/* Help Section */}
      {showHelp && (
        <div className="p-6 bg-card rounded-xl border border-border">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Icon name="HelpCircle" size={20} className="text-accent" />
            How to Find Your Player ID
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {helpSteps?.map((step) => (
              <div key={step?.step} className="text-center">
                <div className="w-full h-32 mb-3 rounded-lg overflow-hidden bg-surface">
                  <Image
                    src={step?.image}
                    alt={step?.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-8 h-8 mx-auto mb-2 bg-accent rounded-full flex items-center justify-center text-primary font-bold text-sm">
                  {step?.step}
                </div>
                <h4 className="text-white font-semibold text-sm mb-1">{step?.title}</h4>
                <p className="text-text-secondary text-xs">{step?.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-accent/10 border border-accent/20 rounded-lg">
            <div className="flex items-start gap-3">
              <Icon name="Info" size={20} className="text-accent mt-0.5" />
              <div>
                <h4 className="text-accent font-semibold mb-1">Important Notes</h4>
                <ul className="text-text-secondary text-sm space-y-1">
                  <li>• Player ID is usually 9-12 digits long</li>
                  <li>• Make sure you're logged into the correct account</li>
                  <li>• Double-check the number before submitting</li>
                  <li>• We never ask for passwords or personal information</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Security Assurance */}
      <div className="p-4 bg-gaming-accent/10 border border-gaming-accent/20 rounded-lg">
        <div className="flex items-center gap-3">
          <Icon name="ShieldCheck" size={20} className="text-gaming-accent" />
          <div>
            <h4 className="text-gaming-accent font-semibold">Your Account is Safe</h4>
            <p className="text-text-secondary text-sm">
              We use official game APIs and never access your account directly. Your login credentials remain private.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountVerification;