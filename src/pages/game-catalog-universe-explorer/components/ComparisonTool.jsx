import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ComparisonTool = ({ 
  comparedGames, 
  onRemoveFromComparison, 
  onClearComparison,
  isVisible,
  onToggle,
  className = '' 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!comparedGames || comparedGames?.length === 0) {
    return null;
  }

  const formatCurrency = (amount) => `$${amount?.toFixed(2)}`;

  const getValueRating = (game) => {
    // Calculate value rating based on top-up amounts and bonuses
    const avgTopUp = game?.topUpDenominations?.reduce((a, b) => a + b, 0) / game?.topUpDenominations?.length;
    const bonusMultiplier = game?.bonusPercentage ? (1 + game?.bonusPercentage / 100) : 1;
    return Math.min(5, Math.round((avgTopUp * bonusMultiplier) / 20));
  };

  return (
    <div className={`fixed bottom-0 left-0 right-0 z-40 transition-all duration-300 ${
      isVisible ? 'translate-y-0' : 'translate-y-full'
    } ${className}`}>
      <div className="bg-card border-t border-border shadow-gaming glass-morphism">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center space-x-3">
            <Icon name="GitCompare" size={20} className="text-accent" />
            <h3 className="font-semibold text-text-primary">
              Compare Games ({comparedGames?.length})
            </h3>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              iconName={isExpanded ? "ChevronDown" : "ChevronUp"}
            >
              {isExpanded ? 'Collapse' : 'Expand'}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearComparison}
              className="text-text-muted hover:text-error"
              iconName="Trash2"
            >
              Clear All
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggle}
            >
              <Icon name="X" size={18} />
            </Button>
          </div>
        </div>

        {/* Comparison Content */}
        <div className={`transition-all duration-300 overflow-hidden ${
          isExpanded ? 'max-h-96' : 'max-h-32'
        }`}>
          <div className="p-4">
            {/* Quick View */}
            {!isExpanded && (
              <div className="flex space-x-4 overflow-x-auto">
                {comparedGames?.map((game) => (
                  <div key={game?.id} className="flex-shrink-0 flex items-center space-x-3 bg-surface rounded-lg p-3 min-w-[200px]">
                    <Image
                      src={game?.image}
                      alt={game?.name}
                      className="w-12 h-12 rounded object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-sm text-text-primary line-clamp-1">
                        {game?.name}
                      </h4>
                      <p className="text-xs text-text-muted">
                        {game?.topUpDenominations?.length} top-up options
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onRemoveFromComparison(game?.id)}
                      className="w-6 h-6"
                    >
                      <Icon name="X" size={12} />
                    </Button>
                  </div>
                ))}
              </div>
            )}

            {/* Detailed View */}
            {isExpanded && (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[800px]">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-3 text-text-muted text-sm font-medium">Game</th>
                      <th className="text-left p-3 text-text-muted text-sm font-medium">Rating</th>
                      <th className="text-left p-3 text-text-muted text-sm font-medium">Players</th>
                      <th className="text-left p-3 text-text-muted text-sm font-medium">Top-up Range</th>
                      <th className="text-left p-3 text-text-muted text-sm font-medium">Bonus</th>
                      <th className="text-left p-3 text-text-muted text-sm font-medium">Value</th>
                      <th className="text-left p-3 text-text-muted text-sm font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparedGames?.map((game) => (
                      <tr key={game?.id} className="border-b border-border/50 hover:bg-surface/30">
                        <td className="p-3">
                          <div className="flex items-center space-x-3">
                            <Image
                              src={game?.image}
                              alt={game?.name}
                              className="w-10 h-10 rounded object-cover"
                            />
                            <div>
                              <h4 className="font-medium text-text-primary">{game?.name}</h4>
                              <p className="text-xs text-text-muted">{game?.developer}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="flex items-center space-x-1">
                            <Icon name="Star" size={14} className="text-conversion-cta fill-current" />
                            <span className="text-sm text-text-primary">{game?.rating}</span>
                          </div>
                        </td>
                        <td className="p-3">
                          <span className="text-sm text-text-primary font-gaming">
                            {game?.playerCount >= 1000000 
                              ? `${(game?.playerCount / 1000000)?.toFixed(1)}M`
                              : `${(game?.playerCount / 1000)?.toFixed(0)}K`
                            }
                          </span>
                        </td>
                        <td className="p-3">
                          <span className="text-sm text-text-primary">
                            {formatCurrency(Math.min(...game?.topUpDenominations))} - {formatCurrency(Math.max(...game?.topUpDenominations))}
                          </span>
                        </td>
                        <td className="p-3">
                          {game?.bonusPercentage ? (
                            <span className="text-sm text-gaming-accent font-bold">
                              +{game?.bonusPercentage}%
                            </span>
                          ) : (
                            <span className="text-sm text-text-muted">None</span>
                          )}
                        </td>
                        <td className="p-3">
                          <div className="flex items-center space-x-1">
                            {[...Array(5)]?.map((_, i) => (
                              <Icon
                                key={i}
                                name="Star"
                                size={12}
                                className={i < getValueRating(game) 
                                  ? "text-conversion-cta fill-current" :"text-text-muted"
                                }
                              />
                            ))}
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="default"
                              size="sm"
                              className="gaming-glow-hover"
                            >
                              Select
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => onRemoveFromComparison(game?.id)}
                              className="w-8 h-8"
                            >
                              <Icon name="X" size={14} />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonTool;