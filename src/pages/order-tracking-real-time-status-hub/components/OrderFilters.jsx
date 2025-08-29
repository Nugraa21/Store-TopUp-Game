import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const OrderFilters = ({ 
  filters, 
  onFiltersChange, 
  onClearFilters, 
  totalOrders, 
  filteredCount 
}) => {
  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'processing', label: 'Processing' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'failed', label: 'Failed' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  const gameOptions = [
    { value: 'all', label: 'All Games' },
    { value: 'valorant', label: 'Valorant' },
    { value: 'league-of-legends', label: 'League of Legends' },
    { value: 'fortnite', label: 'Fortnite' },
    { value: 'apex-legends', label: 'Apex Legends' },
    { value: 'call-of-duty', label: 'Call of Duty' },
    { value: 'genshin-impact', label: 'Genshin Impact' },
    { value: 'minecraft', label: 'Minecraft' },
    { value: 'roblox', label: 'Roblox' }
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'amount-high', label: 'Amount: High to Low' },
    { value: 'amount-low', label: 'Amount: Low to High' },
    { value: 'status', label: 'Status' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const hasActiveFilters = () => {
    return filters?.search || 
           filters?.status !== 'all' || 
           filters?.game !== 'all' || 
           filters?.dateFrom || 
           filters?.dateTo ||
           filters?.minAmount ||
           filters?.maxAmount;
  };

  return (
    <div className="gaming-card p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Icon name="Filter" size={20} className="text-accent" />
          <h3 className="text-lg font-semibold text-text-primary">Filter Orders</h3>
        </div>
        
        <div className="flex items-center gap-4">
          <span className="text-sm text-text-secondary">
            Showing {filteredCount} of {totalOrders} orders
          </span>
          
          {hasActiveFilters() && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              iconName="X"
              iconPosition="left"
            >
              Clear All
            </Button>
          )}
        </div>
      </div>
      {/* Search */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <Input
            type="search"
            placeholder="Search by order number, game name, or item..."
            value={filters?.search}
            onChange={(e) => handleFilterChange('search', e?.target?.value)}
            className="w-full"
          />
        </div>
        
        <Select
          placeholder="Sort by"
          options={sortOptions}
          value={filters?.sortBy}
          onChange={(value) => handleFilterChange('sortBy', value)}
        />
      </div>
      {/* Status and Game Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Select
          label="Status"
          options={statusOptions}
          value={filters?.status}
          onChange={(value) => handleFilterChange('status', value)}
        />
        
        <Select
          label="Game"
          options={gameOptions}
          value={filters?.game}
          onChange={(value) => handleFilterChange('game', value)}
          searchable
        />
      </div>
      {/* Date Range */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          type="date"
          label="From Date"
          value={filters?.dateFrom}
          onChange={(e) => handleFilterChange('dateFrom', e?.target?.value)}
        />
        
        <Input
          type="date"
          label="To Date"
          value={filters?.dateTo}
          onChange={(e) => handleFilterChange('dateTo', e?.target?.value)}
        />
      </div>
      {/* Amount Range */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          type="number"
          label="Min Amount ($)"
          placeholder="0.00"
          min="0"
          step="0.01"
          value={filters?.minAmount}
          onChange={(e) => handleFilterChange('minAmount', e?.target?.value)}
        />
        
        <Input
          type="number"
          label="Max Amount ($)"
          placeholder="1000.00"
          min="0"
          step="0.01"
          value={filters?.maxAmount}
          onChange={(e) => handleFilterChange('maxAmount', e?.target?.value)}
        />
      </div>
      {/* Quick Filter Buttons */}
      <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
        <span className="text-sm text-text-secondary mr-2">Quick filters:</span>
        
        <Button
          variant={filters?.status === 'processing' ? 'default' : 'ghost'}
          size="xs"
          onClick={() => handleFilterChange('status', filters?.status === 'processing' ? 'all' : 'processing')}
        >
          Processing
        </Button>
        
        <Button
          variant={filters?.status === 'completed' ? 'default' : 'ghost'}
          size="xs"
          onClick={() => handleFilterChange('status', filters?.status === 'completed' ? 'all' : 'completed')}
        >
          Completed
        </Button>
        
        <Button
          variant={filters?.dateFrom === new Date()?.toISOString()?.split('T')?.[0] ? 'default' : 'ghost'}
          size="xs"
          onClick={() => {
            const today = new Date()?.toISOString()?.split('T')?.[0];
            handleFilterChange('dateFrom', filters?.dateFrom === today ? '' : today);
          }}
        >
          Today
        </Button>
        
        <Button
          variant={filters?.dateFrom === new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)?.toISOString()?.split('T')?.[0] ? 'default' : 'ghost'}
          size="xs"
          onClick={() => {
            const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)?.toISOString()?.split('T')?.[0];
            handleFilterChange('dateFrom', filters?.dateFrom === weekAgo ? '' : weekAgo);
          }}
        >
          Last 7 Days
        </Button>
      </div>
    </div>
  );
};

export default OrderFilters;