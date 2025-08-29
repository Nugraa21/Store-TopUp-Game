import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationCenter = ({ orders }) => {
  const [notifications, setNotifications] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Generate notifications based on order status
    const generateNotifications = () => {
      const newNotifications = [];
      
      orders?.forEach(order => {
        if (order?.hasRecentUpdate) {
          newNotifications?.push({
            id: `order-${order?.id}`,
            type: 'order_update',
            title: 'Order Status Updated',
            message: `Your ${order?.gameName} order is now ${order?.status?.toLowerCase()}`,
            timestamp: new Date(Date.now() - Math.random() * 3600000), // Random time within last hour
            orderNumber: order?.orderNumber,
            read: false,
            priority: order?.status?.toLowerCase() === 'completed' ? 'high' : 'medium'
          });
        }
        
        // Add delivery notifications for completed orders
        if (order?.status?.toLowerCase() === 'delivered' && order?.deliveredAt) {
          const deliveryTime = new Date(order.deliveredAt);
          if (Date.now() - deliveryTime?.getTime() < 24 * 60 * 60 * 1000) { // Within 24 hours
            newNotifications?.push({
              id: `delivery-${order?.id}`,
              type: 'delivery_complete',
              title: 'Items Delivered Successfully',
              message: `${order?.itemName} has been added to your ${order?.gameName} account`,
              timestamp: deliveryTime,
              orderNumber: order?.orderNumber,
              read: false,
              priority: 'high'
            });
          }
        }
        
        // Add processing notifications
        if (order?.status?.toLowerCase() === 'processing') {
          newNotifications?.push({
            id: `processing-${order?.id}`,
            type: 'processing',
            title: 'Order Being Processed',
            message: `We're preparing your ${order?.gameName} order for delivery`,
            timestamp: new Date(order.orderDate),
            orderNumber: order?.orderNumber,
            read: true,
            priority: 'low'
          });
        }
      });
      
      // Add system notifications
      newNotifications?.push({
        id: 'system-1',
        type: 'system',
        title: 'New Payment Method Added',
        message: 'Apple Pay is now available for faster checkouts',
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        read: false,
        priority: 'medium'
      });
      
      // Sort by timestamp (newest first)
      newNotifications?.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
      
      setNotifications(newNotifications);
    };

    generateNotifications();
  }, [orders]);

  const unreadCount = notifications?.filter(n => !n?.read)?.length;

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'order_update':
        return 'Package';
      case 'delivery_complete':
        return 'CheckCircle';
      case 'processing':
        return 'Clock';
      case 'system':
        return 'Bell';
      default:
        return 'Info';
    }
  };

  const getNotificationColor = (type, priority) => {
    if (priority === 'high') return 'text-success';
    if (type === 'delivery_complete') return 'text-success';
    if (type === 'order_update') return 'text-accent';
    if (type === 'processing') return 'text-warning';
    return 'text-text-secondary';
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - new Date(timestamp);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return new Date(timestamp)?.toLocaleDateString();
  };

  const markAsRead = (notificationId) => {
    setNotifications(prev =>
      prev?.map(n =>
        n?.id === notificationId ? { ...n, read: true } : n
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev?.map(n => ({ ...n, read: true }))
    );
  };

  const clearNotification = (notificationId) => {
    setNotifications(prev =>
      prev?.filter(n => n?.id !== notificationId)
    );
  };

  return (
    <div className="relative">
      {/* Notification Bell */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="relative"
      >
        <Icon name="Bell" size={18} />
        {unreadCount > 0 && (
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-error text-error-foreground text-xs rounded-full flex items-center justify-center font-bold animate-pulse-glow">
            {unreadCount > 9 ? '9+' : unreadCount}
          </div>
        )}
      </Button>
      {/* Notification Panel */}
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full mt-2 w-80 bg-popover border border-border rounded-lg shadow-gaming z-50 glass-morphism max-h-96 overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2">
                <Icon name="Bell" size={18} className="text-accent" />
                <h3 className="font-semibold text-text-primary">Notifications</h3>
                {unreadCount > 0 && (
                  <span className="px-2 py-0.5 bg-error text-error-foreground text-xs rounded-full font-medium">
                    {unreadCount}
                  </span>
                )}
              </div>
              
              {unreadCount > 0 && (
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={markAllAsRead}
                  className="text-xs"
                >
                  Mark all read
                </Button>
              )}
            </div>

            {/* Notifications List */}
            <div className="overflow-y-auto max-h-80">
              {notifications?.length === 0 ? (
                <div className="p-8 text-center">
                  <Icon name="Bell" size={32} className="text-text-muted mx-auto mb-3" />
                  <p className="text-text-secondary">No notifications yet</p>
                  <p className="text-sm text-text-muted">
                    We'll notify you about order updates
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {notifications?.map((notification) => (
                    <div
                      key={notification?.id}
                      className={`p-4 hover:bg-surface/30 transition-colors cursor-pointer ${
                        !notification?.read ? 'bg-accent/5' : ''
                      }`}
                      onClick={() => markAsRead(notification?.id)}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                          !notification?.read ? 'bg-accent/20' : 'bg-surface'
                        }`}>
                          <Icon 
                            name={getNotificationIcon(notification?.type)} 
                            size={16} 
                            className={getNotificationColor(notification?.type, notification?.priority)}
                          />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className={`text-sm font-medium ${
                              !notification?.read ? 'text-text-primary' : 'text-text-secondary'
                            }`}>
                              {notification?.title}
                            </h4>
                            
                            <Button
                              variant="ghost"
                              size="xs"
                              onClick={(e) => {
                                e?.stopPropagation();
                                clearNotification(notification?.id);
                              }}
                              className="opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <Icon name="X" size={12} />
                            </Button>
                          </div>
                          
                          <p className="text-sm text-text-muted mb-2">
                            {notification?.message}
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-text-muted">
                              {formatTimestamp(notification?.timestamp)}
                            </span>
                            
                            {notification?.orderNumber && (
                              <span className="text-xs text-accent font-gaming">
                                #{notification?.orderNumber}
                              </span>
                            )}
                          </div>
                          
                          {!notification?.read && (
                            <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {notifications?.length > 0 && (
              <div className="p-3 border-t border-border bg-surface/30">
                <Button
                  variant="ghost"
                  size="sm"
                  fullWidth
                  className="text-sm"
                >
                  View All Notifications
                </Button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default NotificationCenter;