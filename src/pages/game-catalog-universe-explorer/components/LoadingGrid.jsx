import React from 'react';
import Icon from '../../../components/AppIcon';

const LoadingGrid = ({ count = 12, className = '' }) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ${className}`}>
      {[...Array(count)]?.map((_, index) => (
        <div key={index} className="gaming-card overflow-hidden">
          {/* Image Skeleton */}
          <div className="h-48 bg-surface animate-pulse flex items-center justify-center">
            <Icon name="Image" size={32} className="text-text-muted" />
          </div>
          
          {/* Content Skeleton */}
          <div className="p-4 space-y-3">
            {/* Title and Developer */}
            <div className="space-y-2">
              <div className="h-5 bg-surface animate-pulse rounded"></div>
              <div className="h-4 bg-surface animate-pulse rounded w-2/3"></div>
            </div>
            
            {/* Stats */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="h-4 bg-surface animate-pulse rounded w-12"></div>
                <div className="h-4 bg-surface animate-pulse rounded w-8"></div>
              </div>
              <div className="h-4 bg-surface animate-pulse rounded w-8"></div>
            </div>
            
            {/* Top-up denominations */}
            <div className="space-y-2">
              <div className="h-3 bg-surface animate-pulse rounded w-24"></div>
              <div className="flex space-x-1">
                <div className="h-6 bg-surface animate-pulse rounded w-12"></div>
                <div className="h-6 bg-surface animate-pulse rounded w-12"></div>
                <div className="h-6 bg-surface animate-pulse rounded w-12"></div>
              </div>
            </div>
            
            {/* Categories */}
            <div className="flex space-x-1">
              <div className="h-6 bg-surface animate-pulse rounded w-16"></div>
              <div className="h-6 bg-surface animate-pulse rounded w-12"></div>
            </div>
            
            {/* Button */}
            <div className="h-10 bg-surface animate-pulse rounded"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingGrid;