import React from 'react';
import Icon from '../../../components/AppIcon';

const OrderStats = ({ orders }) => {
  const calculateStats = () => {
    const total = orders?.length;
    const completed = orders?.filter(order => 
      ['completed', 'delivered']?.includes(order?.status?.toLowerCase())
    )?.length;
    const processing = orders?.filter(order => 
      ['processing', 'in-progress', 'delivering']?.includes(order?.status?.toLowerCase())
    )?.length;
    const failed = orders?.filter(order => 
      ['failed', 'cancelled']?.includes(order?.status?.toLowerCase())
    )?.length;
    
    const totalSpent = orders?.reduce((sum, order) => sum + order?.totalAmount, 0);
    const avgOrderValue = total > 0 ? totalSpent / total : 0;
    
    const thisMonth = new Date()?.getMonth();
    const thisYear = new Date()?.getFullYear();
    const monthlyOrders = orders?.filter(order => {
      const orderDate = new Date(order.orderDate);
      return orderDate?.getMonth() === thisMonth && orderDate?.getFullYear() === thisYear;
    });
    
    return {
      total,
      completed,
      processing,
      failed,
      totalSpent,
      avgOrderValue,
      monthlyOrders: monthlyOrders?.length,
      completionRate: total > 0 ? (completed / total) * 100 : 0
    };
  };

  const stats = calculateStats();

  const statCards = [
    {
      title: 'Total Orders',
      value: stats?.total,
      icon: 'Package',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent/20'
    },
    {
      title: 'Completed',
      value: stats?.completed,
      icon: 'CheckCircle',
      color: 'text-success',
      bgColor: 'bg-success/10',
      borderColor: 'border-success/20'
    },
    {
      title: 'Processing',
      value: stats?.processing,
      icon: 'Clock',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      borderColor: 'border-warning/20'
    },
    {
      title: 'Failed',
      value: stats?.failed,
      icon: 'XCircle',
      color: 'text-error',
      bgColor: 'bg-error/10',
      borderColor: 'border-error/20'
    }
  ];

  const summaryStats = [
    {
      title: 'Total Spent',
      value: `$${stats?.totalSpent?.toFixed(2)}`,
      icon: 'DollarSign',
      description: 'Lifetime spending'
    },
    {
      title: 'Average Order',
      value: `$${stats?.avgOrderValue?.toFixed(2)}`,
      icon: 'TrendingUp',
      description: 'Per transaction'
    },
    {
      title: 'This Month',
      value: stats?.monthlyOrders,
      icon: 'Calendar',
      description: 'Orders placed'
    },
    {
      title: 'Success Rate',
      value: `${stats?.completionRate?.toFixed(1)}%`,
      icon: 'Target',
      description: 'Completion rate'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Order Status Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards?.map((stat) => (
          <div
            key={stat?.title}
            className={`gaming-card p-4 border ${stat?.borderColor} ${stat?.bgColor}`}
          >
            <div className="flex items-center justify-between mb-2">
              <Icon name={stat?.icon} size={20} className={stat?.color} />
              <span className={`text-2xl font-bold ${stat?.color}`}>
                {stat?.value}
              </span>
            </div>
            <p className="text-sm text-text-secondary">{stat?.title}</p>
          </div>
        ))}
      </div>
      {/* Summary Statistics */}
      <div className="gaming-card p-6">
        <div className="flex items-center gap-3 mb-6">
          <Icon name="BarChart3" size={20} className="text-accent" />
          <h3 className="text-lg font-semibold text-text-primary">Order Summary</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {summaryStats?.map((stat) => (
            <div key={stat?.title} className="text-center">
              <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center mx-auto mb-3">
                <Icon name={stat?.icon} size={20} className="text-accent" />
              </div>
              <div className="text-2xl font-bold text-text-primary mb-1">
                {stat?.value}
              </div>
              <div className="text-sm font-medium text-text-secondary mb-1">
                {stat?.title}
              </div>
              <div className="text-xs text-text-muted">
                {stat?.description}
              </div>
            </div>
          ))}
        </div>

        {/* Progress Indicators */}
        <div className="mt-8 pt-6 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-text-secondary">Completion Rate</span>
                <span className="text-text-primary font-medium">
                  {stats?.completionRate?.toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-surface rounded-full h-2">
                <div
                  className="bg-success h-2 rounded-full transition-all duration-500"
                  style={{ width: `${stats?.completionRate}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-text-secondary">Processing</span>
                <span className="text-text-primary font-medium">
                  {stats?.total > 0 ? ((stats?.processing / stats?.total) * 100)?.toFixed(1) : 0}%
                </span>
              </div>
              <div className="w-full bg-surface rounded-full h-2">
                <div
                  className="bg-warning h-2 rounded-full transition-all duration-500"
                  style={{ 
                    width: `${stats?.total > 0 ? (stats?.processing / stats?.total) * 100 : 0}%` 
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-text-secondary">Failed Rate</span>
                <span className="text-text-primary font-medium">
                  {stats?.total > 0 ? ((stats?.failed / stats?.total) * 100)?.toFixed(1) : 0}%
                </span>
              </div>
              <div className="w-full bg-surface rounded-full h-2">
                <div
                  className="bg-error h-2 rounded-full transition-all duration-500"
                  style={{ 
                    width: `${stats?.total > 0 ? (stats?.failed / stats?.total) * 100 : 0}%` 
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderStats;