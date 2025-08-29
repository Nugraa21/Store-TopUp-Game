import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LiveChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'agent',
      content: "Hi! I\'m Sarah from Nugra Support. How can I help you with your purchase today?",
      timestamp: new Date(Date.now() - 30000),
      agent: {
        name: 'Sarah',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face'
      }
    }
  ]);

  const quickReplies = [
    "Payment issues",
    "Account verification help",
    "Delivery time questions",
    "Refund policy"
  ];

  const handleSendMessage = () => {
    if (!message?.trim()) return;

    const newMessage = {
      id: messages?.length + 1,
      type: 'user',
      content: message,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setMessage('');

    // Simulate agent response
    setTimeout(() => {
      const agentResponse = {
        id: messages?.length + 2,
        type: 'agent',
        content: "Thanks for your message! I\'ll help you with that right away. Let me check your account details.",
        timestamp: new Date(),
        agent: {
          name: 'Sarah',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face'
        }
      };
      setMessages(prev => [...prev, agentResponse]);
    }, 1500);
  };

  const handleQuickReply = (reply) => {
    setMessage(reply);
  };

  return (
    <>
      {/* Chat Widget Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          variant="default"
          size="lg"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-full w-14 h-14 gaming-glow-hover shadow-lg"
          iconName={isOpen ? "X" : "MessageCircle"}
        />
        
        {!isOpen && (
          <div className="absolute -top-2 -left-2 w-4 h-4 bg-gaming-accent rounded-full animate-pulse-glow"></div>
        )}
      </div>
      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 h-96 bg-card border border-border rounded-lg shadow-gaming z-50 glass-morphism">
          {/* Chat Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-8 h-8 bg-gaming-accent rounded-full flex items-center justify-center">
                  <Icon name="Headphones" size={16} className="text-primary" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-gaming-accent rounded-full border-2 border-card"></div>
              </div>
              <div>
                <p className="font-medium text-text-primary">Live Support</p>
                <p className="text-xs text-gaming-accent">Online • Avg response: 30s</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              iconName="Minimize2"
            />
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 space-y-4 overflow-y-auto max-h-64">
            {messages?.map((msg) => (
              <div
                key={msg?.id}
                className={`flex ${msg?.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-xs ${msg?.type === 'user' ? 'order-2' : 'order-1'}`}>
                  {msg?.type === 'agent' && (
                    <div className="flex items-center space-x-2 mb-1">
                      <img
                        src={msg?.agent?.avatar}
                        alt={msg?.agent?.name}
                        className="w-4 h-4 rounded-full"
                      />
                      <span className="text-xs text-text-secondary">{msg?.agent?.name}</span>
                    </div>
                  )}
                  <div className={`p-3 rounded-lg text-sm ${
                    msg?.type === 'user' ?'bg-accent text-accent-foreground' :'bg-surface text-text-primary'
                  }`}>
                    {msg?.content}
                  </div>
                  <p className="text-xs text-text-muted mt-1">
                    {msg?.timestamp?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Replies */}
          <div className="px-4 py-2 border-t border-border">
            <div className="flex flex-wrap gap-2 mb-3">
              {quickReplies?.map((reply) => (
                <button
                  key={reply}
                  onClick={() => handleQuickReply(reply)}
                  className="px-2 py-1 text-xs bg-surface hover:bg-accent/10 text-text-secondary hover:text-accent rounded-full border border-border transition-colors duration-200"
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-border">
            <div className="flex space-x-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e?.target?.value)}
                onKeyPress={(e) => e?.key === 'Enter' && handleSendMessage()}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 bg-input border border-border rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-sm"
              />
              <Button
                variant="default"
                size="sm"
                onClick={handleSendMessage}
                disabled={!message?.trim()}
                iconName="Send"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default LiveChatWidget;