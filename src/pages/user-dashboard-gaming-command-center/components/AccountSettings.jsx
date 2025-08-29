import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const AccountSettings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState({
    username: 'GamerPro2024',
    email: 'gamer@example.com',
    phone: '+1 (555) 123-4567',
    country: 'United States',
    timezone: 'EST (UTC-5)'
  });

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorEnabled: true,
    emailNotifications: true,
    smsNotifications: false,
    loginAlerts: true
  });

  const [paymentMethods] = useState([
    {
      id: 1,
      type: 'card',
      name: 'Visa ending in 4242',
      icon: 'CreditCard',
      isDefault: true,
      expiryDate: '12/26'
    },
    {
      id: 2,
      type: 'paypal',
      name: 'PayPal Account',
      icon: 'Wallet',
      isDefault: false,
      email: 'gamer@example.com'
    }
  ]);

  const tabs = [
    { id: 'profile', label: 'Profile', icon: 'User' },
    { id: 'security', label: 'Security', icon: 'Shield' },
    { id: 'payments', label: 'Payments', icon: 'CreditCard' },
    { id: 'notifications', label: 'Notifications', icon: 'Bell' }
  ];

  const handleProfileUpdate = (field, value) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleSecurityToggle = (setting) => {
    setSecuritySettings(prev => ({ ...prev, [setting]: !prev?.[setting] }));
  };

  const renderProfileTab = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-4 mb-6">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent to-gaming-accent flex items-center justify-center">
          <Icon name="User" size={32} className="text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-text-primary">{profileData?.username}</h3>
          <p className="text-text-secondary">Gold Gamer • Level 3</p>
          <Button variant="ghost" size="sm" className="mt-2">
            <Icon name="Camera" size={16} className="mr-2" />
            Change Avatar
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Username"
          value={profileData?.username}
          onChange={(e) => handleProfileUpdate('username', e?.target?.value)}
          description="This is your public display name"
        />
        
        <Input
          label="Email Address"
          type="email"
          value={profileData?.email}
          onChange={(e) => handleProfileUpdate('email', e?.target?.value)}
          description="Used for account recovery and notifications"
        />
        
        <Input
          label="Phone Number"
          type="tel"
          value={profileData?.phone}
          onChange={(e) => handleProfileUpdate('phone', e?.target?.value)}
          description="For SMS notifications and security"
        />
        
        <Input
          label="Country"
          value={profileData?.country}
          onChange={(e) => handleProfileUpdate('country', e?.target?.value)}
          description="Determines available payment methods"
        />
      </div>

      <div className="pt-4 border-t border-border">
        <Button variant="default" className="mr-3">
          <Icon name="Save" size={16} className="mr-2" />
          Save Changes
        </Button>
        <Button variant="ghost">
          Cancel
        </Button>
      </div>
    </div>
  );

  const renderSecurityTab = () => (
    <div className="space-y-6">
      <div className="p-4 rounded-lg bg-gaming-accent/10 border border-gaming-accent/20">
        <div className="flex items-center space-x-3 mb-2">
          <Icon name="Shield" size={20} className="text-gaming-accent" />
          <h3 className="font-semibold text-text-primary">Account Security Status</h3>
        </div>
        <p className="text-sm text-text-secondary">
          Your account is well protected with two-factor authentication enabled.
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-surface/20">
          <div>
            <h4 className="font-medium text-text-primary">Two-Factor Authentication</h4>
            <p className="text-sm text-text-muted">Add an extra layer of security to your account</p>
          </div>
          <div className="flex items-center space-x-3">
            <span className={`text-sm font-medium ${securitySettings?.twoFactorEnabled ? 'text-gaming-accent' : 'text-text-muted'}`}>
              {securitySettings?.twoFactorEnabled ? 'Enabled' : 'Disabled'}
            </span>
            <Button 
              variant={securitySettings?.twoFactorEnabled ? "outline" : "default"} 
              size="sm"
              onClick={() => handleSecurityToggle('twoFactorEnabled')}
            >
              {securitySettings?.twoFactorEnabled ? 'Disable' : 'Enable'}
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-surface/20">
          <div>
            <h4 className="font-medium text-text-primary">Login Alerts</h4>
            <p className="text-sm text-text-muted">Get notified of new device logins</p>
          </div>
          <Checkbox
            checked={securitySettings?.loginAlerts}
            onChange={() => handleSecurityToggle('loginAlerts')}
          />
        </div>

        <div className="p-4 rounded-lg border border-border bg-surface/20">
          <h4 className="font-medium text-text-primary mb-3">Recent Login Activity</h4>
          <div className="space-y-3">
            {[
              { device: 'Chrome on Windows', location: 'New York, US', time: '2 hours ago', current: true },
              { device: 'Safari on iPhone', location: 'New York, US', time: '1 day ago', current: false },
              { device: 'Firefox on Windows', location: 'New York, US', time: '3 days ago', current: false }
            ]?.map((login, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-3">
                  <Icon name="Monitor" size={16} className="text-text-muted" />
                  <div>
                    <span className="text-text-primary">{login?.device}</span>
                    {login?.current && (
                      <span className="ml-2 px-2 py-1 text-xs bg-gaming-accent/10 text-gaming-accent rounded-full">
                        Current
                      </span>
                    )}
                    <div className="text-text-muted">{login?.location}</div>
                  </div>
                </div>
                <span className="text-text-muted">{login?.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-border">
        <Button variant="outline" className="mr-3">
          <Icon name="Key" size={16} className="mr-2" />
          Change Password
        </Button>
        <Button variant="ghost">
          <Icon name="Download" size={16} className="mr-2" />
          Download Security Report
        </Button>
      </div>
    </div>
  );

  const renderPaymentsTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-text-primary">Payment Methods</h3>
        <Button variant="default" size="sm">
          <Icon name="Plus" size={16} className="mr-2" />
          Add Payment Method
        </Button>
      </div>

      <div className="space-y-4">
        {paymentMethods?.map((method) => (
          <div
            key={method?.id}
            className="flex items-center justify-between p-4 rounded-lg border border-border bg-surface/20 hover:bg-surface/40 transition-colors"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                <Icon name={method?.icon} size={24} className="text-accent" />
              </div>
              <div>
                <h4 className="font-medium text-text-primary">{method?.name}</h4>
                <div className="flex items-center space-x-2 text-sm text-text-muted">
                  {method?.expiryDate && <span>Expires {method?.expiryDate}</span>}
                  {method?.email && <span>{method?.email}</span>}
                  {method?.isDefault && (
                    <span className="px-2 py-1 text-xs bg-gaming-accent/10 text-gaming-accent rounded-full">
                      Default
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {!method?.isDefault && (
                <Button variant="ghost" size="sm">
                  Set as Default
                </Button>
              )}
              <Button variant="ghost" size="sm" className="text-text-muted hover:text-error">
                <Icon name="Trash2" size={16} />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 rounded-lg border border-border bg-surface/20">
        <h4 className="font-medium text-text-primary mb-3">Billing Information</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Billing Address" placeholder="123 Main Street" />
          <Input label="City" placeholder="New York" />
          <Input label="State/Province" placeholder="NY" />
          <Input label="ZIP/Postal Code" placeholder="10001" />
        </div>
      </div>
    </div>
  );

  const renderNotificationsTab = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="p-4 rounded-lg border border-border bg-surface/20">
          <h4 className="font-medium text-text-primary mb-3">Email Notifications</h4>
          <div className="space-y-3">
            {[
              { key: 'orderUpdates', label: 'Order Updates', description: 'Purchase confirmations and delivery status' },
              { key: 'promotions', label: 'Promotions & Deals', description: 'Special offers and discounts' },
              { key: 'gameUpdates', label: 'Game Updates', description: 'New games and content releases' },
              { key: 'security', label: 'Security Alerts', description: 'Account security notifications' }
            ]?.map((notification) => (
              <div key={notification?.key} className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-text-primary">{notification?.label}</p>
                  <p className="text-sm text-text-muted">{notification?.description}</p>
                </div>
                <Checkbox defaultChecked />
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-lg border border-border bg-surface/20">
          <h4 className="font-medium text-text-primary mb-3">Push Notifications</h4>
          <div className="space-y-3">
            {[
              { key: 'instantDelivery', label: 'Instant Delivery', description: 'When your top-ups are delivered' },
              { key: 'priceAlerts', label: 'Price Alerts', description: 'When wishlist items go on sale' },
              { key: 'loyaltyRewards', label: 'Loyalty Rewards', description: 'Points earned and tier updates' }
            ]?.map((notification) => (
              <div key={notification?.key} className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-text-primary">{notification?.label}</p>
                  <p className="text-sm text-text-muted">{notification?.description}</p>
                </div>
                <Checkbox defaultChecked />
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-lg border border-border bg-surface/20">
          <h4 className="font-medium text-text-primary mb-3">SMS Notifications</h4>
          <div className="space-y-3">
            {[
              { key: 'criticalAlerts', label: 'Critical Security Alerts', description: 'Important account security updates' },
              { key: 'orderConfirmations', label: 'Order Confirmations', description: 'SMS confirmation for purchases' }
            ]?.map((notification) => (
              <div key={notification?.key} className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-text-primary">{notification?.label}</p>
                  <p className="text-sm text-text-muted">{notification?.description}</p>
                </div>
                <Checkbox />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-border">
        <Button variant="default">
          <Icon name="Save" size={16} className="mr-2" />
          Save Notification Preferences
        </Button>
      </div>
    </div>
  );

  return (
    <div className="gaming-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-text-primary">Account Settings</h2>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Icon name="Shield" size={16} className="text-gaming-accent" />
          <span>Secure Account</span>
        </div>
      </div>
      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-6 bg-surface/30 p-1 rounded-lg overflow-x-auto">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 whitespace-nowrap ${
              activeTab === tab?.id
                ? 'bg-accent text-accent-foreground'
                : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
            }`}
          >
            <Icon name={tab?.icon} size={16} />
            <span>{tab?.label}</span>
          </button>
        ))}
      </div>
      {/* Tab Content */}
      <div className="min-h-[400px]">
        {activeTab === 'profile' && renderProfileTab()}
        {activeTab === 'security' && renderSecurityTab()}
        {activeTab === 'payments' && renderPaymentsTab()}
        {activeTab === 'notifications' && renderNotificationsTab()}
      </div>
    </div>
  );
};

export default AccountSettings;