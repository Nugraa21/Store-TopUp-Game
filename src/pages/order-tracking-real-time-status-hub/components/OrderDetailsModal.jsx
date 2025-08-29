import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import OrderTimeline from './OrderTimeline';

const OrderDetailsModal = ({ order, isOpen, onClose, onDownloadReceipt, onContactSupport }) => {
  if (!isOpen || !order) return null;

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPaymentMethodIcon = (method) => {
    switch (method?.toLowerCase()) {
      case 'credit card': case'debit card':
        return 'CreditCard';
      case 'paypal':
        return 'Wallet';
      case 'apple pay':
        return 'Smartphone';
      case 'google pay':
        return 'Smartphone';
      default:
        return 'CreditCard';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden bg-background border border-border rounded-xl shadow-gaming">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border bg-surface/50">
          <div className="flex items-center gap-4">
            <Image
              src={order?.gameImage}
              alt={order?.gameName}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div>
              <h2 className="text-xl font-semibold text-text-primary">
                Order Details
              </h2>
              <p className="text-sm text-text-secondary font-gaming">
                #{order?.orderNumber}
              </p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            iconName="X"
          />
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="p-6 space-y-8">
            {/* Order Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column - Order Info */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-text-primary mb-4">
                    Order Information
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-surface/30 rounded-lg">
                      <Image
                        src={order?.gameImage}
                        alt={order?.gameName}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-text-primary">
                          {order?.gameName}
                        </h4>
                        <p className="text-sm text-text-secondary">
                          {order?.itemName}
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="text-sm text-text-muted">
                            Qty: {order?.quantity}
                          </span>
                          <span className="text-sm font-medium text-text-primary">
                            ${order?.itemPrice?.toFixed(2)} each
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Order Details */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-text-muted">Order Date:</span>
                        <p className="font-medium text-text-primary">
                          {formatDate(order?.orderDate)}
                        </p>
                      </div>
                      
                      <div>
                        <span className="text-text-muted">Order Status:</span>
                        <p className="font-medium text-text-primary capitalize">
                          {order?.status}
                        </p>
                      </div>
                      
                      {order?.estimatedDelivery && (
                        <div className="col-span-2">
                          <span className="text-text-muted">Estimated Delivery:</span>
                          <p className="font-medium text-text-primary">
                            {formatDate(order?.estimatedDelivery)}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Payment Information */}
                <div>
                  <h3 className="text-lg font-semibold text-text-primary mb-4">
                    Payment Information
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 bg-surface/30 rounded-lg">
                      <Icon 
                        name={getPaymentMethodIcon(order?.paymentMethod)} 
                        size={20} 
                        className="text-accent" 
                      />
                      <div>
                        <p className="font-medium text-text-primary">
                          {order?.paymentMethod}
                        </p>
                        <p className="text-sm text-text-secondary">
                          {order?.paymentDetails}
                        </p>
                      </div>
                    </div>

                    {/* Price Breakdown */}
                    <div className="space-y-2 p-4 bg-surface/30 rounded-lg">
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Subtotal:</span>
                        <span className="text-text-primary">
                          ${(order?.itemPrice * order?.quantity)?.toFixed(2)}
                        </span>
                      </div>
                      
                      {order?.discount > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-text-secondary">Discount:</span>
                          <span className="text-success">
                            -${order?.discount?.toFixed(2)}
                          </span>
                        </div>
                      )}
                      
                      <div className="flex justify-between text-sm">
                        <span className="text-text-secondary">Processing Fee:</span>
                        <span className="text-text-primary">
                          ${order?.processingFee?.toFixed(2)}
                        </span>
                      </div>
                      
                      <div className="border-t border-border pt-2 mt-2">
                        <div className="flex justify-between font-semibold">
                          <span className="text-text-primary">Total:</span>
                          <span className="text-text-primary">
                            ${order?.totalAmount?.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Timeline */}
              <div>
                <OrderTimeline order={order} />
              </div>
            </div>

            {/* Delivery Information */}
            {order?.deliveryInfo && (
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-4">
                  Delivery Information
                </h3>
                
                <div className="p-4 bg-surface/30 rounded-lg space-y-3">
                  <div className="flex items-center gap-3">
                    <Icon name="User" size={18} className="text-accent" />
                    <div>
                      <p className="font-medium text-text-primary">
                        {order?.deliveryInfo?.recipientName}
                      </p>
                      <p className="text-sm text-text-secondary">
                        {order?.deliveryInfo?.gameUsername}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Icon name="Gamepad2" size={18} className="text-accent" />
                    <div>
                      <p className="font-medium text-text-primary">
                        Platform: {order?.deliveryInfo?.platform}
                      </p>
                      <p className="text-sm text-text-secondary">
                        Server: {order?.deliveryInfo?.server}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Transaction History */}
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Transaction History
              </h3>
              
              <div className="space-y-3">
                {order?.transactionHistory?.map((transaction, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-surface/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Icon 
                        name={transaction?.type === 'payment' ? 'CreditCard' : 'Package'} 
                        size={16} 
                        className="text-accent" 
                      />
                      <div>
                        <p className="font-medium text-text-primary text-sm">
                          {transaction?.description}
                        </p>
                        <p className="text-xs text-text-muted">
                          {formatDate(transaction?.timestamp)}
                        </p>
                      </div>
                    </div>
                    
                    <div className={`px-2 py-1 rounded text-xs font-medium ${
                      transaction?.status === 'success' ?'bg-success/10 text-success'
                        : transaction?.status === 'pending' ?'bg-warning/10 text-warning' :'bg-error/10 text-error'
                    }`}>
                      {transaction?.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between p-6 border-t border-border bg-surface/50">
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <Icon name="Shield" size={16} className="text-success" />
            <span>Secure transaction protected by Nugra</span>
          </div>
          
          <div className="flex items-center gap-3">
            {(order?.status?.toLowerCase() === 'completed' || order?.status?.toLowerCase() === 'delivered') && (
              <Button
                variant="outline"
                onClick={() => onDownloadReceipt(order)}
                iconName="Download"
                iconPosition="left"
              >
                Download Receipt
              </Button>
            )}
            
            <Button
              variant="secondary"
              onClick={() => onContactSupport(order)}
              iconName="MessageCircle"
              iconPosition="left"
            >
              Contact Support
            </Button>
            
            <Button
              variant="default"
              onClick={onClose}
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsModal;