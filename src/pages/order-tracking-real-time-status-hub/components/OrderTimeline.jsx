import React from 'react';
import Icon from '../../../components/AppIcon';

const OrderTimeline = ({ order }) => {
  const timelineSteps = [
    {
      id: 'placed',
      title: 'Order Placed',
      description: 'Your order has been received and confirmed',
      icon: 'ShoppingCart',
      completed: true,
      timestamp: order?.orderDate
    },
    {
      id: 'processing',
      title: 'Processing Payment',
      description: 'Verifying payment and preparing your order',
      icon: 'CreditCard',
      completed: order?.status !== 'pending',
      timestamp: order?.paymentProcessedAt
    },
    {
      id: 'preparing',
      title: 'Preparing Delivery',
      description: 'Generating your digital items and codes',
      icon: 'Package',
      completed: ['in-progress', 'delivering', 'completed', 'delivered']?.includes(order?.status?.toLowerCase()),
      timestamp: order?.preparationStartedAt
    },
    {
      id: 'delivering',
      title: 'Delivering',
      description: 'Sending items to your game account',
      icon: 'Truck',
      completed: ['completed', 'delivered']?.includes(order?.status?.toLowerCase()),
      timestamp: order?.deliveryStartedAt
    },
    {
      id: 'completed',
      title: 'Delivered',
      description: 'Items successfully added to your account',
      icon: 'CheckCircle',
      completed: ['completed', 'delivered']?.includes(order?.status?.toLowerCase()),
      timestamp: order?.deliveredAt
    }
  ];

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return '';
    return new Date(timestamp)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStepStatus = (step, index) => {
    if (order?.status?.toLowerCase() === 'failed' || order?.status?.toLowerCase() === 'cancelled') {
      return index === 0 ? 'completed' : 'failed';
    }
    
    if (step?.completed) return 'completed';
    
    const currentStepIndex = timelineSteps?.findIndex(s => 
      s?.id === order?.status?.toLowerCase() || 
      (order?.status?.toLowerCase() === 'in-progress' && s?.id === 'preparing')
    );
    
    if (index === currentStepIndex) return 'current';
    return 'pending';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Icon name="Clock" size={20} className="text-accent" />
        <h3 className="text-lg font-semibold text-text-primary">Order Timeline</h3>
      </div>
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
        
        {timelineSteps?.map((step, index) => {
          const status = getStepStatus(step, index);
          
          return (
            <div key={step?.id} className="relative flex items-start gap-4 pb-8 last:pb-0">
              {/* Timeline Node */}
              <div className={`relative z-10 w-12 h-12 rounded-full border-2 flex items-center justify-center ${
                status === 'completed'
                  ? 'bg-success border-success text-success-foreground'
                  : status === 'current' ?'bg-accent border-accent text-accent-foreground animate-pulse-glow'
                  : status === 'failed' ?'bg-error border-error text-error-foreground' :'bg-surface border-border text-text-secondary'
              }`}>
                <Icon 
                  name={status === 'failed' ? 'XCircle' : step?.icon} 
                  size={20} 
                />
              </div>
              {/* Content */}
              <div className="flex-1 min-w-0 pt-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className={`font-medium ${
                    status === 'completed' || status === 'current'
                      ? 'text-text-primary' :'text-text-secondary'
                  }`}>
                    {step?.title}
                  </h4>
                  
                  {step?.timestamp && (
                    <span className="text-sm text-text-muted font-gaming">
                      {formatTimestamp(step?.timestamp)}
                    </span>
                  )}
                </div>
                
                <p className={`text-sm ${
                  status === 'completed' || status === 'current'
                    ? 'text-text-secondary' :'text-text-muted'
                }`}>
                  {status === 'failed' && index > 0 ?'Step cancelled due to order failure'
                    : step?.description
                  }
                </p>

                {/* Current Step Indicator */}
                {status === 'current' && (
                  <div className="mt-2 flex items-center gap-2 text-sm text-accent">
                    <div className="w-2 h-2 bg-accent rounded-full animate-pulse-glow" />
                    <span>In progress...</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {/* Estimated Completion */}
      {order?.estimatedDelivery && !['completed', 'delivered', 'failed', 'cancelled']?.includes(order?.status?.toLowerCase()) && (
        <div className="mt-6 p-4 bg-accent/5 border border-accent/20 rounded-lg">
          <div className="flex items-center gap-3">
            <Icon name="Clock" size={18} className="text-accent" />
            <div>
              <p className="font-medium text-text-primary">Estimated Completion</p>
              <p className="text-sm text-text-secondary">
                {formatTimestamp(order?.estimatedDelivery)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderTimeline;