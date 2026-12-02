import React from 'react';
import { MEAL_OPTIONS } from '../../data/eventData';
import type { StepId } from '../../types/owambe';
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, SparkIcon } from '../Icons';

interface RsvpScreenProps {
  guestName: string;
  guestPhone: string;
  attending: boolean;
  meal: string;
  onChangeName: (name: string) => void;
  onChangePhone: (phone: string) => void;
  onChangeAttending: (attending: boolean) => void;
  onChangeMeal: (meal: string) => void;
  onAutofillDemo: () => void;
  onGoToStep: (step: StepId) => void;
}

export const RsvpScreen: React.FC<RsvpScreenProps> = ({
  guestName,
  guestPhone,
  attending,
  meal,
  onChangeName,
  onChangePhone,
  onChangeAttending,
  onChangeMeal,
  onAutofillDemo,
  onGoToStep,
}) => {
  return (
    <section className="screen-animate" aria-label="Confirm Your Seat">
      <div className="page-header">
        <h1 className="page-title">Confirm Your Seat</h1>
        <button type="button" className="autofill-pill" onClick={onAutofillDemo}>
          <SparkIcon size={12} />
          <span>1-Tap Demo Fill</span>
        </button>
      </div>

      <div className="form-stack">
        <div className="form-row-2">
          <label className="field-group">
            <span className="field-label">Full Name (Printed on Gate Pass)</span>
            <input
              type="text"
              className="text-input"
              placeholder="e.g. Tunde Bakare"
              value={guestName}
              onChange={(e) => onChangeName(e.target.value)}
            />
          </label>

          <label className="field-group">
            <span className="field-label">WhatsApp Number (Pass Delivery)</span>
            <input
              type="tel"
              className="text-input"
              placeholder="+234 803 456 7890"
              value={guestPhone}
              onChange={(e) => onChangePhone(e.target.value)}
            />
          </label>
        </div>

        <div className="field-group">
          <span className="field-label">Will You Be Attending?</span>
          <div className="segmented-control" role="group" aria-label="Attendance">
            <button
              type="button"
              className={`seg-btn${attending ? ' active' : ''}`}
              aria-pressed={attending}
              onClick={() => onChangeAttending(true)}
            >
              Joyfully Attending
            </button>
            <button
              type="button"
              className={`seg-btn${!attending ? ' active' : ''}`}
              aria-pressed={!attending}
              onClick={() => onChangeAttending(false)}
            >
              Sending Blessings
            </button>
          </div>
        </div>

        {attending && (
          <div className="field-group">
            <span className="field-label">Reception Meal Preference</span>
            <div className="choice-list" role="radiogroup" aria-label="Reception Meal Preference">
              {MEAL_OPTIONS.map((option) => {
                const selected = meal === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    className={`choice-row${selected ? ' active' : ''}`}
                    onClick={() => onChangeMeal(option)}
                  >
                    <span>{option}</span>
                    <span className="choice-indicator">
                      {selected && <CheckIcon size={12} />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="action-bar mobile-sticky-cta">
        <button type="button" className="btn-primary" onClick={() => onGoToStep(3)}>
          <span>Continue to Aso Ebi</span>
          <ArrowRightIcon size={16} />
        </button>
        <button type="button" className="btn-ghost" onClick={() => onGoToStep(1)}>
          <ArrowLeftIcon size={14} /> Back to Invitation
        </button>
      </div>
    </section>
  );
};
