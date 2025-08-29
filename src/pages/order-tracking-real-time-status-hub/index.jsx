import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import OrderCard from './components/OrderCard';
import OrderFilters from './components/OrderFilters';
import OrderDetailsModal from './components/OrderDetailsModal';
import OrderStats from './components/OrderStats';
import NotificationCenter from './components/NotificationCenter';

const OrderTrackingPage = () => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    game: 'all',
    dateFrom: '',
    dateTo: '',
    minAmount: '',
    maxAmount: '',
    sortBy: 'newest'
  });

  // Mock orders data
  const mockOrders = [
    {
      id: 1,
      orderNumber: 'NG-2025-001234',
      gameName: 'Valorant',
      gameImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=400&fit=crop',
      itemName: '2400 Valorant Points',
      itemPrice: 19.99,
      quantity: 1,
      totalAmount: 21.98,
      discount: 0,
      processingFee: 1.99,
      status: 'Delivered',
      orderDate: new Date('2025-01-28T10:30:00'),
      estimatedDelivery: new Date('2025-01-28T11:00:00'),
      deliveredAt: new Date('2025-01-28T10:45:00'),
      paymentProcessedAt: new Date('2025-01-28T10:32:00'),
      preparationStartedAt: new Date('2025-01-28T10:35:00'),
      deliveryStartedAt: new Date('2025-01-28T10:40:00'),
      paymentMethod: 'Credit Card',
      paymentDetails: '**** **** **** 4532',
      hasRecentUpdate: true,
      lastUpdateTime: '15 minutes ago',
      deliveryInfo: {
        recipientName: 'Alex Chen',
        gameUsername: 'AlexGamer2024',
        platform: 'PC',
        server: 'NA-West'
      },
      transactionHistory: [
        {
          type: 'payment',
          description: 'Payment processed successfully',
          status: 'success',
          timestamp: new Date('2025-01-28T10:32:00')
        },
        {
          type: 'delivery',
          description: 'Items delivered to game account',
          status: 'success',
          timestamp: new Date('2025-01-28T10:45:00')
        }
      ]
    },
    {
      id: 2,
      orderNumber: 'NG-2025-001235',
      gameName: 'League of Legends',
      gameImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=400&fit=crop',
      itemName: '1380 Riot Points',
      itemPrice: 9.99,
      quantity: 2,
      totalAmount: 21.97,
      discount: 0,
      processingFee: 1.99,
      status: 'In-Progress',
      orderDate: new Date('2025-01-28T14:15:00'),
      estimatedDelivery: new Date('2025-01-28T15:30:00'),
      paymentProcessedAt: new Date('2025-01-28T14:17:00'),
      preparationStartedAt: new Date('2025-01-28T14:20:00'),
      paymentMethod: 'PayPal',
      paymentDetails: 'alex.chen@email.com',
      hasRecentUpdate: false,
      deliveryInfo: {
        recipientName: 'Alex Chen',
        gameUsername: 'RiftMaster',
        platform: 'PC',
        server: 'NA'
      },
      transactionHistory: [
        {
          type: 'payment',
          description: 'Payment processed successfully',
          status: 'success',
          timestamp: new Date('2025-01-28T14:17:00')
        },
        {
          type: 'delivery',
          description: 'Preparing items for delivery',
          status: 'pending',
          timestamp: new Date('2025-01-28T14:20:00')
        }
      ]
    },
    {
      id: 3,
      orderNumber: 'NG-2025-001236',
      gameName: 'Fortnite',
      gameImage: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop',
      itemName: '1000 V-Bucks',
      itemPrice: 7.99,
      quantity: 1,
      totalAmount: 9.98,
      discount: 0,
      processingFee: 1.99,
      status: 'Processing',
      orderDate: new Date('2025-01-28T16:45:00'),
      estimatedDelivery: new Date('2025-01-28T17:15:00'),
      paymentMethod: 'Apple Pay',
      paymentDetails: 'Apple ID Payment',
      hasRecentUpdate: true,
      lastUpdateTime: '5 minutes ago',
      deliveryInfo: {
        recipientName: 'Alex Chen',
        gameUsername: 'BuildMaster99',
        platform: 'PlayStation',
        server: 'Global'
      },
      transactionHistory: [
        {
          type: 'payment',
          description: 'Payment being processed',
          status: 'pending',
          timestamp: new Date('2025-01-28T16:47:00')
        }
      ]
    },
    {
      id: 4,
      orderNumber: 'NG-2025-001237',
      gameName: 'Apex Legends',
      gameImage: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&h=400&fit=crop',
      itemName: '1000 Apex Coins',
      itemPrice: 9.99,
      quantity: 1,
      totalAmount: 11.98,
      discount: 0,
      processingFee: 1.99,
      status: 'Failed',
      orderDate: new Date('2025-01-27T09:20:00'),
      paymentMethod: 'Credit Card',
      paymentDetails: '**** **** **** 1234',
      hasRecentUpdate: false,
      deliveryInfo: {
        recipientName: 'Alex Chen',
        gameUsername: 'ApexHunter',
        platform: 'PC',
        server: 'US-East'
      },
      transactionHistory: [
        {
          type: 'payment',
          description: 'Payment failed - insufficient funds',
          status: 'failed',
          timestamp: new Date('2025-01-27T09:22:00')
        }
      ]
    },
    {
      id: 5,
      orderNumber: 'NG-2025-001238',
      gameName: 'Genshin Impact',
      gameImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
      itemName: '980 Genesis Crystals',
      itemPrice: 14.99,
      quantity: 1,
      totalAmount: 16.98,
      discount: 0,
      processingFee: 1.99,
      status: 'Completed',
      orderDate: new Date('2025-01-26T20:10:00'),
      deliveredAt: new Date('2025-01-26T20:25:00'),
      paymentProcessedAt: new Date('2025-01-26T20:12:00'),
      preparationStartedAt: new Date('2025-01-26T20:15:00'),
      deliveryStartedAt: new Date('2025-01-26T20:20:00'),
      paymentMethod: 'Google Pay',
      paymentDetails: 'Google Account Payment',
      hasRecentUpdate: false,
      deliveryInfo: {
        recipientName: 'Alex Chen',
        gameUsername: 'Traveler2024',
        platform: 'Mobile',
        server: 'America'
      },
      transactionHistory: [
        {
          type: 'payment',
          description: 'Payment processed successfully',
          status: 'success',
          timestamp: new Date('2025-01-26T20:12:00')
        },
        {
          type: 'delivery',
          description: 'Items delivered to game account',
          status: 'success',
          timestamp: new Date('2025-01-26T20:25:00')
        }
      ]
    }
  ];

  const [orders] = useState(mockOrders);

  // Filter orders based on current filters
  const filteredOrders = orders?.filter(order => {
    // Search filter
    if (filters?.search) {
      const searchTerm = filters?.search?.toLowerCase();
      const matchesSearch = 
        order?.orderNumber?.toLowerCase()?.includes(searchTerm) ||
        order?.gameName?.toLowerCase()?.includes(searchTerm) ||
        order?.itemName?.toLowerCase()?.includes(searchTerm);
      if (!matchesSearch) return false;
    }

    // Status filter
    if (filters?.status !== 'all' && order?.status?.toLowerCase() !== filters?.status) {
      return false;
    }

    // Game filter
    if (filters?.game !== 'all' && order?.gameName?.toLowerCase()?.replace(/\s+/g, '-') !== filters?.game) {
      return false;
    }

    // Date range filter
    if (filters?.dateFrom) {
      const orderDate = new Date(order.orderDate);
      const fromDate = new Date(filters.dateFrom);
      if (orderDate < fromDate) return false;
    }

    if (filters?.dateTo) {
      const orderDate = new Date(order.orderDate);
      const toDate = new Date(filters.dateTo);
      toDate?.setHours(23, 59, 59, 999); // End of day
      if (orderDate > toDate) return false;
    }

    // Amount range filter
    if (filters?.minAmount && order?.totalAmount < parseFloat(filters?.minAmount)) {
      return false;
    }

    if (filters?.maxAmount && order?.totalAmount > parseFloat(filters?.maxAmount)) {
      return false;
    }

    return true;
  });

  // Sort filtered orders
  const sortedOrders = [...filteredOrders]?.sort((a, b) => {
    switch (filters?.sortBy) {
      case 'newest':
        return new Date(b.orderDate) - new Date(a.orderDate);
      case 'oldest':
        return new Date(a.orderDate) - new Date(b.orderDate);
      case 'amount-high':
        return b?.totalAmount - a?.totalAmount;
      case 'amount-low':
        return a?.totalAmount - b?.totalAmount;
      case 'status':
        return a?.status?.localeCompare(b?.status);
      default:
        return 0;
    }
  });

  const handleViewDetails = (order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const handleDownloadReceipt = (order) => {
    // Mock receipt download
    const receiptData = {
      orderNumber: order?.orderNumber,
      gameName: order?.gameName,
      itemName: order?.itemName,
      amount: order?.totalAmount,
      date: order?.orderDate
    };
    
    const blob = new Blob([JSON.stringify(receiptData, null, 2)], {
      type: 'application/json'
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt-${order?.orderNumber}.json`;
    document.body?.appendChild(a);
    a?.click();
    document.body?.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleContactSupport = (order) => {
    // Mock support contact
    alert(`Opening support chat for order ${order?.orderNumber}. Our team will assist you shortly!`);
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      status: 'all',
      game: 'all',
      dateFrom: '',
      dateTo: '',
      minAmount: '',
      maxAmount: '',
      sortBy: 'newest'
    });
  };

  // Real-time updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time order status updates
      // In a real app, this would be WebSocket or polling
    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Order Tracking - Real-time Status Hub | Nugra Store</title>
        <meta name="description" content="Track your gaming purchases in real-time with comprehensive order status updates, delivery confirmations, and transaction history." />
      </Helmet>
      <Header />
      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div>
                <h1 className="text-3xl font-bold text-text-primary mb-2">
                  Order Tracking Hub
                </h1>
                <p className="text-text-secondary">
                  Monitor your gaming purchases with real-time status updates and delivery confirmations
                </p>
              </div>

              <div className="flex items-center gap-4">
                <NotificationCenter orders={orders} />
                
                <Button
                  variant="outline"
                  iconName="RefreshCw"
                  iconPosition="left"
                  onClick={() => window.location?.reload()}
                >
                  Refresh
                </Button>
                
                <Button
                  variant="default"
                  iconName="Plus"
                  iconPosition="left"
                  onClick={() => window.location.href = '/game-catalog-universe-explorer'}
                >
                  New Order
                </Button>
              </div>
            </div>
          </div>

          {/* Order Statistics */}
          <div className="mb-8">
            <OrderStats orders={orders} />
          </div>

          {/* Filters */}
          <div className="mb-8">
            <OrderFilters
              filters={filters}
              onFiltersChange={setFilters}
              onClearFilters={handleClearFilters}
              totalOrders={orders?.length}
              filteredCount={sortedOrders?.length}
            />
          </div>

          {/* Orders List */}
          <div className="space-y-6">
            {sortedOrders?.length === 0 ? (
              <div className="gaming-card p-12 text-center">
                <Icon name="Package" size={48} className="text-text-muted mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  No Orders Found
                </h3>
                <p className="text-text-secondary mb-6">
                  {orders?.length === 0 
                    ? "You haven't placed any orders yet. Start shopping to see your orders here!" :"No orders match your current filters. Try adjusting your search criteria."
                  }
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  {orders?.length === 0 ? (
                    <Button
                      variant="default"
                      iconName="ShoppingCart"
                      iconPosition="left"
                      onClick={() => window.location.href = '/game-catalog-universe-explorer'}
                    >
                      Start Shopping
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      iconName="RotateCcw"
                      iconPosition="left"
                      onClick={handleClearFilters}
                    >
                      Clear Filters
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <>
                {/* Results Header */}
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-text-primary">
                    Your Orders ({sortedOrders?.length})
                  </h2>
                  
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <div className="w-2 h-2 bg-accent rounded-full animate-pulse-glow" />
                    <span>Live updates enabled</span>
                  </div>
                </div>

                {/* Orders */}
                <div className="space-y-4">
                  {sortedOrders?.map((order) => (
                    <OrderCard
                      key={order?.id}
                      order={order}
                      onViewDetails={handleViewDetails}
                      onDownloadReceipt={handleDownloadReceipt}
                      onContactSupport={handleContactSupport}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Load More Button (for pagination in real app) */}
          {sortedOrders?.length > 0 && sortedOrders?.length >= 10 && (
            <div className="mt-8 text-center">
              <Button
                variant="outline"
                iconName="ChevronDown"
                iconPosition="right"
              >
                Load More Orders
              </Button>
            </div>
          )}
        </div>
      </main>
      {/* Order Details Modal */}
      <OrderDetailsModal
        order={selectedOrder}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedOrder(null);
        }}
        onDownloadReceipt={handleDownloadReceipt}
        onContactSupport={handleContactSupport}
      />
      {/* Footer */}
      <footer className="bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Icon name="Shield" size={20} className="text-success" />
              <span className="text-sm text-text-secondary">
                All transactions are secured and protected by Nugra Store
              </span>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-text-muted">
              <span>Need help? Contact our 24/7 support team</span>
              <Button variant="link" size="sm">
                Support Center
              </Button>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-border text-center text-sm text-text-muted">
            <p>&copy; {new Date()?.getFullYear()} Nugra Store. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default OrderTrackingPage;