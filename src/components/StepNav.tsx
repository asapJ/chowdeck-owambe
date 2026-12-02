import React from 'react';
import { STEP_ITEMS } from '../data/eventData';
import type { StepId } from '../types/owambe';

interface StepNavProps {
  currentStep: StepId;
  onSelectStep: (step: StepId) => void;
}

export const StepNav: React.FC<StepNavProps> = ({ currentStep, onSelectStep }) => {
  return (
    <nav className="step-nav" aria-label="RSVP Steps">
      {STEP_ITEMS.map((item) => {
        const isActive = item.step === currentStep;
        return (
          <button
            key={item.step}
            type="button"
            className={`step-tab${isActive ? ' active' : ''}`}
            aria-current={isActive ? 'step' : undefined}
            onClick={() => onSelectStep(item.step)}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
};
