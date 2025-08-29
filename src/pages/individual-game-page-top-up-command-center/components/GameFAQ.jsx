import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const GameFAQ = ({ gameName }) => {
  const [openItems, setOpenItems] = useState(new Set([0])); // First item open by default
  const [searchQuery, setSearchQuery] = useState('');

  const faqData = [
    {
      id: 0,
      category: 'Account & Delivery',
      question: `How do I find my ${gameName} Player ID?`,
      answer: `To find your Player ID in ${gameName}:\n\n1. Open the game and go to your profile\n2. Look for "Player ID" or "UID" in your profile settings\n3. It's usually a 9-10 digit number\n4. You can also find it in the game settings under "Account"\n\nMake sure to double-check this number as incorrect IDs will delay delivery.`,
      helpful: 234,
      tags: ['player-id', 'account', 'delivery']
    },
    {
      id: 1,
      category: 'Payment & Pricing',question: 'How long does delivery take?',
      answer: `Most ${gameName} top-ups are delivered instantly:\n\n• Average delivery time: 1.8 minutes\n• 95% of orders: Under 2 minutes\n• Peak hours: Up to 5 minutes\n• Maintenance periods: May take longer\n\nYou'll receive email and SMS notifications when your credits are delivered.`,
      helpful: 189,
      tags: ['delivery', 'time', 'instant']
    },
    {
      id: 2,
      category: 'Account & Delivery',
      question: 'Is it safe to provide my game account details?',
      answer: `Yes, it's completely safe. Here's why:\n\n• We only need your Player ID (public information)\n• We never ask for passwords or personal details\n• All transactions use official game APIs\n• Your account remains secure throughout the process\n• We're certified by major gaming platforms\n\nWe've processed over 2 million transactions with zero security incidents.`,
      helpful: 156,
      tags: ['safety', 'security', 'account']
    },
    {
      id: 3,
      category: 'Payment & Pricing',
      question: 'What payment methods do you accept?',
      answer: `We accept all major payment methods:\n\n• Credit/Debit Cards (Visa, Mastercard, Amex)\n• Digital Wallets (PayPal, Apple Pay, Google Pay)\n• Cryptocurrency (Bitcoin, Ethereum, USDT)\n• Bank Transfers (selected regions)\n• Gift Cards (Amazon, Google Play)\n\nAll payments are processed securely with 256-bit SSL encryption.`,
      helpful: 143,
      tags: ['payment', 'methods', 'cards']
    },
    {
      id: 4,
      category: 'Technical Support',
      question: 'What if I don\'t receive my credits?',
      answer: `If you don't receive your credits within 10 minutes:\n\n1. Check your game account and restart the app\n2. Verify the Player ID you provided is correct\n3. Contact our 24/7 support team\n4. We'll investigate and resolve within 1 hour\n5. Full refund if we can't deliver\n\nOur success rate is 99.97%, but we're here to help if issues occur.`,
      helpful: 98,
      tags: ['support', 'refund', 'delivery-issues']
    },
    {
      id: 5,
      category: 'Account & Delivery',
      question: 'Can I get a refund?',
      answer: `Refund policy for ${gameName} top-ups:\n\n• Before delivery: Full refund within 24 hours\n• After delivery: No refunds (digital goods policy)\n• Failed delivery: Automatic full refund\n• Wrong amount delivered: We'll correct it immediately\n• Technical issues: Case-by-case basis\n\nRefunds are processed within 3-5 business days to your original payment method.`,
      helpful: 87,
      tags: ['refund', 'policy', 'money-back']
    },
    {
      id: 6,
      category: 'Technical Support',question: 'Do you offer bulk discounts?',
      answer: `Yes! We offer automatic bulk discounts:\n\n• 3-4 items: 5% discount\n• 5-9 items: 10% discount\n• 10+ items: 15% discount\n• VIP members: Additional 5% off\n• Team orders: Custom pricing available\n\nDiscounts apply automatically at checkout. Contact us for enterprise pricing.`,
      helpful: 76,
      tags: ['bulk', 'discount', 'pricing']
    },
    {
      id: 7,
      category: 'Technical Support',question: 'Is there a limit to how much I can purchase?',
      answer: `Purchase limits for ${gameName}:\n\n• New accounts: $500 per day\n• Verified accounts: $2,000 per day\n• VIP members: $5,000 per day\n• Enterprise accounts: Custom limits\n\nLimits reset daily at midnight UTC. Contact support to increase your limits with verification.`,
      helpful: 65,
      tags: ['limits', 'purchase', 'verification']
    }
  ];

  const categories = [...new Set(faqData.map(item => item.category))];

  const toggleItem = (id) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems?.has(id)) {
      newOpenItems?.delete(id);
    } else {
      newOpenItems?.add(id);
    }
    setOpenItems(newOpenItems);
  };

  const filteredFAQ = faqData?.filter(item =>
    item?.question?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    item?.answer?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    item?.tags?.some(tag => tag?.toLowerCase()?.includes(searchQuery?.toLowerCase()))
  );

  const formatAnswer = (answer) => {
    return answer?.split('\n')?.map((line, index) => (
      <span key={index}>
        {line}
        {index < answer?.split('\n')?.length - 1 && <br />}
      </span>
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Frequently Asked Questions</h2>
        <Button variant="outline" size="sm">
          <Icon name="MessageCircle" size={16} className="mr-2" />
          Ask Question
        </Button>
      </div>
      {/* Search Bar */}
      <div className="relative">
        <Icon name="Search" size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-secondary" />
        <input
          type="text"
          placeholder="Search FAQ..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e?.target?.value)}
          className="w-full pl-12 pr-4 py-3 bg-surface border border-border rounded-lg text-white placeholder-text-secondary focus:outline-none focus:border-accent transition-colors"
        />
      </div>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={searchQuery === '' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setSearchQuery('')}
        >
          All Categories
        </Button>
        {categories?.map((category) => (
          <Button
            key={category}
            variant="outline"
            size="sm"
            onClick={() => setSearchQuery(category)}
            className="text-sm"
          >
            {category}
          </Button>
        ))}
      </div>
      {/* FAQ Items */}
      <div className="space-y-4">
        {filteredFAQ?.length === 0 ? (
          <div className="text-center py-12">
            <Icon name="Search" size={48} className="mx-auto text-text-muted mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">No results found</h3>
            <p className="text-text-secondary">
              Try different keywords or browse all categories
            </p>
          </div>
        ) : (
          filteredFAQ?.map((item) => (
            <div
              key={item?.id}
              className="bg-card border border-border rounded-lg overflow-hidden"
            >
              <button
                onClick={() => toggleItem(item?.id)}
                className="w-full p-6 text-left hover:bg-surface/50 transition-colors focus:outline-none focus:bg-surface/50"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs text-accent font-gaming uppercase tracking-wider">
                        {item?.category}
                      </span>
                      <div className="flex items-center gap-1 text-text-secondary">
                        <Icon name="ThumbsUp" size={12} />
                        <span className="text-xs">{item?.helpful}</span>
                      </div>
                    </div>
                    <h3 className="text-white font-semibold text-lg pr-4">
                      {item?.question}
                    </h3>
                  </div>
                  <Icon
                    name="ChevronDown"
                    size={20}
                    className={`text-text-secondary transition-transform duration-200 ${
                      openItems?.has(item?.id) ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              {openItems?.has(item?.id) && (
                <div className="px-6 pb-6 border-t border-border">
                  <div className="pt-4">
                    <div className="text-text-secondary leading-relaxed mb-4">
                      {formatAnswer(item?.answer)}
                    </div>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item?.tags?.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                      <Button variant="ghost" size="sm" className="text-text-secondary hover:text-gaming-accent">
                        <Icon name="ThumbsUp" size={16} className="mr-2" />
                        Helpful ({item?.helpful})
                      </Button>
                      <Button variant="ghost" size="sm" className="text-text-secondary hover:text-accent">
                        <Icon name="Share" size={16} className="mr-2" />
                        Share
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
      {/* Contact Support */}
      <div className="p-6 bg-surface rounded-xl border border-border">
        <div className="text-center">
          <Icon name="Headphones" size={48} className="mx-auto text-accent mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Still Need Help?</h3>
          <p className="text-text-secondary mb-6">
            Our 24/7 support team is ready to assist you with any questions about {gameName} top-ups.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="default">
              <Icon name="MessageCircle" size={16} className="mr-2" />
              Live Chat
            </Button>
            <Button variant="outline">
              <Icon name="Mail" size={16} className="mr-2" />
              Email Support
            </Button>
            <Button variant="outline">
              <Icon name="Phone" size={16} className="mr-2" />
              Call Us
            </Button>
          </div>
        </div>
      </div>
      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-card rounded-lg text-center">
          <div className="text-2xl font-bold text-gaming-accent mb-1">2.1M+</div>
          <div className="text-text-secondary text-sm">Orders Completed</div>
        </div>
        <div className="p-4 bg-card rounded-lg text-center">
          <div className="text-2xl font-bold text-gaming-accent mb-1">4.9/5</div>
          <div className="text-text-secondary text-sm">Customer Rating</div>
        </div>
        <div className="p-4 bg-card rounded-lg text-center">
          <div className="text-2xl font-bold text-gaming-accent mb-1">&lt; 2min</div>
          <div className="text-text-secondary text-sm">Avg Response</div>
        </div>
        <div className="p-4 bg-card rounded-lg text-center">
          <div className="text-2xl font-bold text-gaming-accent mb-1">99.97%</div>
          <div className="text-text-secondary text-sm">Success Rate</div>
        </div>
      </div>
    </div>
  );
};

export default GameFAQ;