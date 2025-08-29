import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const RecentOrders = () => {
  const [filter, setFilter] = useState('all');

  const orders = [
    {
      id: "ORD-2024-001",
      game: "Valorant",
      gameIcon: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=64&h=64&fit=crop&crop=center",
      item: "1000 VP",
      amount: "$9.99",
      status: "completed",
      date: "2024-08-29",
      time: "14:32"
    },
    {
      id: "ORD-2024-002",
      game: "Mobile Legends",
      gameIcon: "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?w=64&h=64&fit=crop&crop=center",
      item: "275 Diamonds",
      amount: "$4.99",
      status: "processing",
      date: "2024-08-29",
      time: "13:15"
    },
    {
      id: "ORD-2024-003",
      game: "PUBG Mobile",
      gameIcon: "https://images.pixabay.com/photo/2018/05/08/21/29/cyber-3384242_1280.jpg?w=64&h=64&fit=crop&crop=center",
      item: "600 UC",
      amount: "$9.99",
      status: "completed",
      date: "2024-08-28",
      time: "19:45"
    },
    {
      id: "ORD-2024-004",
      game: "Free Fire",
      gameIcon: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=64&h=64&fit=crop&crop=center",
      item: "1080 Diamonds",
      amount: "$19.99",
      status: "failed",
      date: "2024-08-28",
      time: "16:22"
    },
    {
      id: "ORD-2024-005",
      game: "Genshin Impact",
      gameIcon: "https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?w=64&h=64&fit=crop&crop=center",
      item: "300 Genesis Crystals",
      amount: "$4.99",
      status: "completed",
      date: "2024-08-27",
      time: "11:30"
    }
  ];

  const statusConfig = {
    completed: {
      color: 'text-gaming-accent',
      bg: 'bg-gaming-accent/10',
      icon: 'CheckCircle',
      label: 'Completed'
    },
    processing: {
      color: 'text-conversion-cta',
      bg: 'bg-conversion-cta/10',
      icon: 'Clock',
      label: 'Processing'
    },
    failed: {
      color: 'text-error',
      bg: 'bg-error/10',
      icon: 'XCircle',
      label: 'Failed'
    }
  };

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders?.filter(order => order?.status === filter);

  return (
    <div className="gaming-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-text-primary">Recent Orders</h2>
        <Link 
          to="/order-tracking-real-time-status-hub"
          className="text-accent hover:text-accent/80 text-sm font-medium transition-colors"
        >
          View All Orders
        </Link>
      </div>
      {/* Filter Tabs */}
      <div className="flex space-x-1 mb-6 bg-surface/30 p-1 rounded-lg">
        {[
          { key: 'all', label: 'All Orders' },
          { key: 'completed', label: 'Completed' },
          { key: 'processing', label: 'Processing' },
          { key: 'failed', label: 'Failed' }
        ]?.map((tab) => (
          <button
            key={tab?.key}
            onClick={() => setFilter(tab?.key)}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              filter === tab?.key
                ? 'bg-accent text-accent-foreground'
                : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
            }`}
          >
            {tab?.label}
          </button>
        ))}
      </div>
      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders?.length > 0 ? (
          filteredOrders?.map((order) => (
            <div
              key={order?.id}
              className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-accent/30 bg-surface/20 hover:bg-surface/40 transition-all duration-300 group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-surface">
                  <Image
                    src={order?.gameIcon}
                    alt={order?.game}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-semibold text-text-primary group-hover:text-accent transition-colors">
                      {order?.game}
                    </h3>
                    <span className="text-text-muted">•</span>
                    <span className="text-sm text-text-secondary">{order?.item}</span>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-xs text-text-muted">
                    <span>Order #{order?.id}</span>
                    <span>{order?.date} at {order?.time}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="font-semibold text-text-primary">{order?.amount}</div>
                  <div className={`flex items-center space-x-1 text-xs ${statusConfig?.[order?.status]?.color}`}>
                    <Icon name={statusConfig?.[order?.status]?.icon} size={12} />
                    <span>{statusConfig?.[order?.status]?.label}</span>
                  </div>
                </div>

                <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <Icon name="ExternalLink" size={16} />
                </Button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <Icon name="Package" size={48} className="text-text-muted mx-auto mb-4" />
            <p className="text-text-secondary">No orders found for the selected filter.</p>
          </div>
        )}
      </div>
      {filteredOrders?.length > 0 && (
        <div className="mt-6 pt-4 border-t border-border">
          <Button variant="outline" fullWidth>
            <Icon name="Plus" size={16} className="mr-2" />
            Load More Orders
          </Button>
        </div>
      )}
    </div>
  );
};

export default RecentOrders;