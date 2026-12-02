import React from 'react';
import { EVENT_INFO, SCHEDULE_ITEMS } from '../../data/eventData';
import type { ScheduleId, StepId } from '../../types/owambe';
import { ArrowUpRightIcon, CalendarIcon, MapPinIcon } from '../Icons';

interface InviteScreenProps {
  scheduleId: ScheduleId;
  onSelectSchedule: (id: ScheduleId) => void;
  onShowVenuePin: () => void;
  onGoToStep: (step: StepId) => void;
  onCantMakeIt: () => void;
}

export const InviteScreen: React.FC<InviteScreenProps> = ({
  scheduleId,
  onSelectSchedule,
  onShowVenuePin,
  onGoToStep,
  onCantMakeIt,
}) => {
  return (
    <section className="screen-animate" aria-label="Wedding Invitation">
      <div className="invite-hero">
        <span className="invite-badge">Strictly by Invitation</span>

        <div className="monogram-seal" aria-hidden="true">
          <span>{EVENT_INFO.monogram}</span>
        </div>

        <p className="families-line">Together with their families</p>
        <h1 className="couple-names">{EVENT_INFO.couple}</h1>
        <p className="hashtag-line">{EVENT_INFO.hashtag}</p>

        <div className="event-meta">
          <div className="meta-row">
            <CalendarIcon size={16} />
            <span>{EVENT_INFO.dateLabel}</span>
          </div>
          <div className="meta-row">
            <MapPinIcon size={16} />
            <span>{EVENT_INFO.venueShort}</span>
          </div>
        </div>

        <div className="colours-strip">
          <span className="colours-label">Colour of the Day</span>
          <div className="swatch-group">
            <span className="swatch-chip">
              <span className="swatch-dot" style={{ backgroundColor: '#048C5D' }} />
              Emerald
            </span>
            <span className="swatch-chip">
              <span className="swatch-dot" style={{ backgroundColor: '#E6C27A' }} />
              Champagne Gold
            </span>
          </div>
        </div>
      </div>

      <div className="section-block">
        <div className="block-header">
          <h2 className="block-title">Wedding Schedule</h2>
          <button type="button" className="text-link-btn" onClick={onShowVenuePin}>
            <span>View Map Pin</span>
            <ArrowUpRightIcon size={13} />
          </button>
        </div>

        <div className="schedule-list" role="radiogroup" aria-label="Wedding Schedule">
          {SCHEDULE_ITEMS.map((item) => {
            const active = item.id === scheduleId;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={active}
                className={`schedule-item${active ? ' active' : ''}`}
                onClick={() => onSelectSchedule(item.id)}
              >
                <strong>{item.title}</strong>
                <span>{item.detail}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="cta-stack">
        <button type="button" className="btn-primary" onClick={() => onGoToStep(2)}>
          <span>RSVP &amp; Get Entry Pass</span>
          <span className="free-tag">₦0 Free</span>
        </button>
        <button type="button" className="btn-secondary-gold" onClick={onCantMakeIt}>
          Can&apos;t Make It? Send a Gift or Blessing
        </button>
      </div>
    </section>
  );
};
