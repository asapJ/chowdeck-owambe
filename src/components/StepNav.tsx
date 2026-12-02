import React from 'react';
import { STEP_ITEMS } from '../data/eventData';
import type { StepId } from '../types/owambe';

interface StepNavProps {
  currentStep: StepId;
  attending: boolean;
  onSelectStep: (step: StepId) => void;
}

export const StepNav: React.FC<StepNavProps> = ({
  currentStep,
  attending,
  onSelectStep,
}) => {
  return (
    <div className="step-rail-wrap">
      <nav className="step-rail-inner" aria-label="RSVP Steps">
        {STEP_ITEMS.map((item) => {
          const isActive = item.step === currentStep;
          const isCompleted = item.step < currentStep;
          const labelParts = item.label.split('. ');
          const stepLabel =
            item.step === 5 && !attending ? 'Finish' : labelParts[1];
          return (
            <button
              key={item.step}
              type="button"
              className={`step-rail-btn${isActive ? ' active' : ''}${isCompleted ? ' completed' : ''}`}
              aria-current={isActive ? 'step' : undefined}
              onClick={() => onSelectStep(item.step)}
            >
              <span className="step-num">0{labelParts[0]}</span>
              <span>{stepLabel}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
