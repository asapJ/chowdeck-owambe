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
      <div className="invite-banner">
        <div className="invite-top-row">
          <span className="invite-pill">Strictly by Invitation</span>
          <span className="hashtag-tag">{EVENT_INFO.hashtag}</span>
        </div>

        <div className="invite-couple-row">
          <div className="monogram-badge" aria-hidden="true">
            {EVENT_INFO.monogram}
          </div>
          <div>
            <p className="families-line">Together with their families</p>
            <h1 className="couple-headline">{EVENT_INFO.couple}</h1>
          </div>
        </div>

        <div className="invite-meta-grid">
          <div className="meta-cell">
            <CalendarIcon size={17} />
            <div>
              <span className="meta-cell-label">Date</span>
              <span className="meta-cell-val">{EVENT_INFO.dateLabel}</span>
            </div>
          </div>
          <div className="meta-cell">
            <MapPinIcon size={17} />
            <div>
              <span className="meta-cell-label">Venue</span>
              <span className="meta-cell-val">{EVENT_INFO.venueShort}</span>
            </div>
          </div>
        </div>

        <div className="dress-row">
          <span className="dress-label">Colour of the Day</span>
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

        <div className="schedule-grid" role="radiogroup" aria-label="Wedding Schedule">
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

      <div className="action-bar mobile-sticky-cta">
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
