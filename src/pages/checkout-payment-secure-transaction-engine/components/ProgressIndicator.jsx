import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressIndicator = ({ currentStep, steps }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6">
      <div className="flex items-center justify-between">
        {steps?.map((step, index) => (
          <React.Fragment key={step?.id}>
            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                index < currentStep
                  ? 'bg-gaming-accent border-gaming-accent text-primary'
                  : index === currentStep
                  ? 'bg-accent border-accent text-accent-foreground gaming-glow'
                  : 'bg-surface border-border text-text-muted'
              }`}>
                {index < currentStep ? (
                  <Icon name="Check" size={16} />
                ) : (
                  <Icon name={step?.icon} size={16} />
                )}
              </div>
              <div className="mt-2 text-center">
                <p className={`text-sm font-medium ${
                  index <= currentStep ? 'text-text-primary' : 'text-text-muted'
                }`}>
                  {step?.title}
                </p>
                <p className={`text-xs ${
                  index <= currentStep ? 'text-text-secondary' : 'text-text-muted'
                }`}>
                  {step?.description}
                </p>
              </div>
            </div>
            
            {index < steps?.length - 1 && (
              <div className={`flex-1 h-0.5 mx-4 transition-all duration-300 ${
                index < currentStep ? 'bg-gaming-accent' : 'bg-border'
              }`}>
                <div className={`h-full transition-all duration-500 ${
                  index < currentStep ? 'w-full bg-gaming-accent' : 'w-0 bg-accent'
                }`}></div>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ProgressIndicator;