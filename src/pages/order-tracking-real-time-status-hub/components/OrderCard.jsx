import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const OrderCard = ({ order, onViewDetails, onDownloadReceipt, onContactSupport }) => {
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'processing':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'in-progress': case'delivering':
        return 'text-accent bg-accent/10 border-accent/20';
      case 'completed': case'delivered':
        return 'text-success bg-success/10 border-success/20';
      case 'failed': case'cancelled':
        return 'text-error bg-error/10 border-error/20';
      default:
        return 'text-text-secondary bg-surface border-border';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'processing':
        return 'Clock';
      case 'in-progress': case'delivering':
        return 'Truck';
      case 'completed': case'delivered':
        return 'CheckCircle';
      case 'failed': case'cancelled':
        return 'XCircle';
      default:
        return 'Package';
    }
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getProgressPercentage = (status) => {
    switch (status?.toLowerCase()) {
      case 'processing':
        return 25;
      case 'in-progress': case'delivering':
        return 75;
      case 'completed':
      case 'delivered':
        return 100;
      case 'failed': case'cancelled':
        return 0;
      default:
        return 0;
    }
  };

  return (
    <div className="gaming-card p-6 hover:shadow-gaming transition-all duration-300 border-l-4 border-l-accent">
      <div className="flex flex-col lg:flex-row lg:items-center gap-6">
        {/* Game Image & Basic Info */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="relative">
            <Image
              src={order?.gameImage}
              alt={order?.gameName}
              className="w-16 h-16 rounded-lg object-cover"
            />
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-accent-foreground">
                {order?.quantity}
              </span>
            </div>
          </div>
          
          <div className="min-w-0">
            <h3 className="font-semibold text-text-primary truncate">
              {order?.gameName}
            </h3>
            <p className="text-sm text-text-secondary">
              {order?.itemName}
            </p>
            <p className="text-xs text-text-muted font-gaming">
              Order #{order?.orderNumber}
            </p>
          </div>
        </div>

        {/* Status & Progress */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-3">
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium border ${getStatusColor(order?.status)}`}>
              <Icon name={getStatusIcon(order?.status)} size={14} />
              <span>{order?.status}</span>
            </div>
            
            {order?.estimatedDelivery && (
              <div className="text-sm text-text-secondary">
                <Icon name="Clock" size={14} className="inline mr-1" />
                ETA: {formatDate(order?.estimatedDelivery)}
              </div>
            )}
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-surface rounded-full h-2 mb-2">
            <div
              className={`h-2 rounded-full transition-all duration-500 ${
                order?.status?.toLowerCase() === 'completed' || order?.status?.toLowerCase() === 'delivered'
                  ? 'bg-success'
                  : order?.status?.toLowerCase() === 'failed' || order?.status?.toLowerCase() === 'cancelled'
                  ? 'bg-error' :'bg-accent'
              }`}
              style={{ width: `${getProgressPercentage(order?.status)}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">
              Ordered: {formatDate(order?.orderDate)}
            </span>
            <span className="font-semibold text-text-primary">
              ${order?.totalAmount?.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-2 flex-shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails(order)}
            iconName="Eye"
            iconPosition="left"
          >
            Details
          </Button>
          
          {(order?.status?.toLowerCase() === 'completed' || order?.status?.toLowerCase() === 'delivered') && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDownloadReceipt(order)}
              iconName="Download"
              iconPosition="left"
            >
              Receipt
            </Button>
          )}
          
          {(order?.status?.toLowerCase() === 'failed' || order?.status?.toLowerCase() === 'cancelled') && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onContactSupport(order)}
              iconName="MessageCircle"
              iconPosition="left"
            >
              Support
            </Button>
          )}
        </div>
      </div>
      {/* Real-time Update Indicator */}
      {order?.hasRecentUpdate && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center gap-2 text-sm text-accent">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse-glow" />
            <span>Status updated {order?.lastUpdateTime}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderCard;