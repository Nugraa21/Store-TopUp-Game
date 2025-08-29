import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const UserReviews = ({ gameName }) => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showAllReviews, setShowAllReviews] = useState(false);

  const reviews = [
    {
      id: 1,
      user: {
        name: 'GamerPro2024',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face',
        level: 'Verified Buyer',
        totalOrders: 23
      },
      rating: 5,
      title: 'Lightning fast delivery!',
      content: `Ordered 10,000 diamonds and received them in under 2 minutes. The process was smooth and the customer service is excellent. I've been using Nugra for months now and they never disappoint.`,
      date: '2024-08-27',
      helpful: 42,
      verified: true,
      orderAmount: '$49.99'
    },
    {
      id: 2,
      user: {
        name: 'MobileGamer_X',avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',level: 'VIP Member',
        totalOrders: 67
      },
      rating: 5,
      title: 'Best prices and instant delivery',content: `Compared prices across multiple sites and Nugra consistently offers the best deals. The bonus credits are a nice touch too!`,date: '2024-08-26',
      helpful: 38,
      verified: true,
      orderAmount: '$24.99'
    },
    {
      id: 3,
      user: {
        name: 'CasualPlayer99',avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',level: 'Regular Customer',
        totalOrders: 8
      },
      rating: 4,
      title: 'Great service, minor delay',content: `Usually instant but this time took about 5 minutes. Support was helpful and explained it was due to high demand. Still satisfied overall.`,date: '2024-08-25',
      helpful: 15,
      verified: true,
      orderAmount: '$9.99'
    },
    {
      id: 4,
      user: {
        name: 'EsportsChamp',avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',level: 'Pro Gamer',
        totalOrders: 156
      },
      rating: 5,
      title: 'Reliable for tournament prep',
      content: `As a competitive player, I need reliable top-ups before tournaments. Nugra has never let me down. The bulk discounts are perfect for teams too.`,
      date: '2024-08-24',
      helpful: 89,
      verified: true,
      orderAmount: '$199.99'
    }
  ];

  const ratingDistribution = [
    { stars: 5, count: 2847, percentage: 89 },
    { stars: 4, count: 298, percentage: 9 },
    { stars: 3, count: 45, percentage: 1 },
    { stars: 2, count: 12, percentage: 0.5 },
    { stars: 1, count: 8, percentage: 0.5 }
  ];

  const filters = [
    { id: 'all', label: 'All Reviews', count: 3210 },
    { id: '5', label: '5 Stars', count: 2847 },
    { id: '4', label: '4 Stars', count: 298 },
    { id: 'verified', label: 'Verified Only', count: 3156 },
    { id: 'recent', label: 'Recent', count: 156 }
  ];

  const displayedReviews = showAllReviews ? reviews : reviews?.slice(0, 3);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={16}
        className={index < rating ? 'text-gaming-accent fill-current' : 'text-text-muted'}
      />
    ));
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Customer Reviews</h2>
        <Button variant="outline" size="sm">
          <Icon name="Edit" size={16} className="mr-2" />
          Write Review
        </Button>
      </div>
      {/* Rating Overview */}
      <div className="p-6 bg-surface rounded-xl border border-border">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Overall Rating */}
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-4 mb-4">
              <span className="text-4xl font-bold text-white">4.9</span>
              <div>
                <div className="flex items-center gap-1 mb-1">
                  {renderStars(5)}
                </div>
                <p className="text-text-secondary text-sm">Based on 3,210 reviews</p>
              </div>
            </div>
            <p className="text-gaming-accent font-semibold">
              98% of customers recommend Nugra for {gameName}
            </p>
          </div>

          {/* Rating Distribution */}
          <div className="space-y-2">
            {ratingDistribution?.map((rating) => (
              <div key={rating?.stars} className="flex items-center gap-3">
                <span className="text-sm text-text-secondary w-8">{rating?.stars}★</span>
                <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gaming-accent rounded-full transition-all duration-500"
                    style={{ width: `${rating?.percentage}%` }}
                  ></div>
                </div>
                <span className="text-sm text-text-secondary w-12 text-right">
                  {rating?.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Review Filters */}
      <div className="flex flex-wrap gap-2">
        {filters?.map((filter) => (
          <Button
            key={filter?.id}
            variant={selectedFilter === filter?.id ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedFilter(filter?.id)}
            className="text-sm"
          >
            {filter?.label} ({filter?.count})
          </Button>
        ))}
      </div>
      {/* Reviews List */}
      <div className="space-y-6">
        {displayedReviews?.map((review) => (
          <div key={review?.id} className="p-6 bg-card rounded-xl border border-border">
            {/* Review Header */}
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src={review?.user?.avatar}
                  alt={review?.user?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <h4 className="text-white font-semibold">{review?.user?.name}</h4>
                  {review?.verified && (
                    <div className="trust-badge text-xs">
                      <Icon name="ShieldCheck" size={12} />
                      <span>Verified</span>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center gap-4 text-sm text-text-secondary mb-2">
                  <span>{review?.user?.level}</span>
                  <span>•</span>
                  <span>{review?.user?.totalOrders} orders</span>
                  <span>•</span>
                  <span>{formatDate(review?.date)}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {renderStars(review?.rating)}
                  </div>
                  <span className="text-text-secondary text-sm">
                    Purchase: {review?.orderAmount}
                  </span>
                </div>
              </div>
            </div>

            {/* Review Content */}
            <div className="mb-4">
              <h5 className="text-white font-semibold mb-2">{review?.title}</h5>
              <p className="text-text-secondary leading-relaxed">{review?.content}</p>
            </div>

            {/* Review Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-border">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="text-text-secondary hover:text-accent">
                  <Icon name="ThumbsUp" size={16} className="mr-2" />
                  Helpful ({review?.helpful})
                </Button>
                <Button variant="ghost" size="sm" className="text-text-secondary hover:text-accent">
                  <Icon name="MessageCircle" size={16} className="mr-2" />
                  Reply
                </Button>
              </div>
              
              <Button variant="ghost" size="sm" className="text-text-secondary hover:text-accent">
                <Icon name="Flag" size={16} />
              </Button>
            </div>
          </div>
        ))}
      </div>
      {/* Load More Button */}
      {!showAllReviews && reviews?.length > 3 && (
        <div className="text-center">
          <Button 
            variant="outline" 
            onClick={() => setShowAllReviews(true)}
            className="px-8"
          >
            <Icon name="ChevronDown" size={16} className="mr-2" />
            Show All Reviews ({reviews?.length - 3} more)
          </Button>
        </div>
      )}
      {/* Review Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-surface rounded-lg text-center">
          <div className="text-2xl font-bold text-gaming-accent mb-1">1.8min</div>
          <div className="text-text-secondary text-sm">Avg Delivery</div>
        </div>
        <div className="p-4 bg-surface rounded-lg text-center">
          <div className="text-2xl font-bold text-gaming-accent mb-1">99.97%</div>
          <div className="text-text-secondary text-sm">Success Rate</div>
        </div>
        <div className="p-4 bg-surface rounded-lg text-center">
          <div className="text-2xl font-bold text-gaming-accent mb-1">24/7</div>
          <div className="text-text-secondary text-sm">Support</div>
        </div>
        <div className="p-4 bg-surface rounded-lg text-center">
          <div className="text-2xl font-bold text-gaming-accent mb-1">500K+</div>
          <div className="text-text-secondary text-sm">Happy Gamers</div>
        </div>
      </div>
    </div>
  );
};

export default UserReviews;