import React from 'react';
import { CASH_AMOUNTS, REGISTRY_ITEMS } from '../../data/eventData';
import type { GiftMode, StepId } from '../../types/owambe';
import { formatNaira } from '../../utils/format';
import { ArrowLeftIcon, CheckIcon } from '../Icons';

interface GiftingScreenProps {
  giftMode: GiftMode;
  cashAmount: number;
  blessingNote: string;
  coverFee: boolean;
  registryItemId: string | null;
  grandTotal: number;
  onChangeGiftMode: (mode: GiftMode) => void;
  onChangeCashAmount: (amount: number) => void;
  onChangeBlessingNote: (note: string) => void;
  onToggleCoverFee: (cover: boolean) => void;
  onToggleRegistryItem: (id: string) => void;
  onSkipGifting: () => void;
  onCompletePass: () => void;
  onGoToStep: (step: StepId) => void;
}

export const GiftingScreen: React.FC<GiftingScreenProps> = ({
  giftMode,
  cashAmount,
  blessingNote,
  coverFee,
  registryItemId,
  grandTotal,
  onChangeGiftMode,
  onChangeCashAmount,
  onChangeBlessingNote,
  onToggleCoverFee,
  onToggleRegistryItem,
  onSkipGifting,
  onCompletePass,
  onGoToStep,
}) => {
  return (
    <section className="screen-animate" aria-label="Bless the Couple">
      <div className="screen-header">
        <h2 className="screen-title">Bless the Couple</h2>
        <button type="button" className="skip-link" onClick={onSkipGifting}>
          Skip
        </button>
      </div>

      <div className="segmented-control gift-tabs" role="tablist" aria-label="Gifting Mode">
        <button
          type="button"
          role="tab"
          aria-selected={giftMode === 'cash'}
          className={`seg-btn${giftMode === 'cash' ? ' active' : ''}`}
          onClick={() => onChangeGiftMode('cash')}
        >
          Love Bank (Cash)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={giftMode === 'chowstore'}
          className={`seg-btn${giftMode === 'chowstore' ? ' active' : ''}`}
          onClick={() => onChangeGiftMode('chowstore')}
        >
          Chowstore Registry
        </button>
      </div>

      {giftMode === 'cash' ? (
        <div className="gift-surface" role="tabpanel" aria-label="Love Bank Cash">
          <span className="field-label">Select Cash Blessing Amount</span>
          <div className="amount-grid" role="radiogroup" aria-label="Cash Blessing Amount">
            {CASH_AMOUNTS.map((amt) => {
              const active = cashAmount === amt;
              return (
                <button
                  key={amt}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  className={`amt-pill${active ? ' active' : ''}`}
                  onClick={() => onChangeCashAmount(amt)}
                >
                  {amt === 0 ? 'None' : formatNaira(amt)}
                </button>
              );
            })}
          </div>

          <label className="field-group">
            <span className="field-label">Personal Note to Tobi &amp; Ada</span>
            <input
              type="text"
              className="text-input"
              value={blessingNote}
              onChange={(e) => onChangeBlessingNote(e.target.value)}
            />
          </label>

          <label className="fee-cover-row">
            <input
              type="checkbox"
              checked={coverFee}
              onChange={(e) => onToggleCoverFee(e.target.checked)}
            />
            <span>Cover convenience fee so Tobi &amp; Ada receive 100% of your gift</span>
          </label>
        </div>
      ) : (
        <div role="tabpanel" aria-label="Chowstore Registry">
          <div className="chowstore-banner">
            <strong>Fulfilled by Chowstore</strong>
            <span>Held &amp; delivered in one scheduled post-honeymoon drop.</span>
          </div>
          <div className="registry-list">
            {REGISTRY_ITEMS.map((item) => {
              const selected = registryItemId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  className={`registry-item${selected ? ' selected' : ''}`}
                  onClick={() => onToggleRegistryItem(item.id)}
                >
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.category}</span>
                  </div>
                  <span className="registry-price-pill">{formatNaira(item.price)}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="summary-bar">
        <div>
          <span className="sum-label">Checkout Summary (RSVP Pass is Free)</span>
          <strong>{formatNaira(grandTotal)}</strong>
        </div>
        <span className="instant-pill">Instant Transfer / Card</span>
      </div>

      <div className="cta-stack">
        <button type="button" className="btn-primary" onClick={onCompletePass}>
          <span>Confirm &amp; Generate Entry Pass</span>
          <CheckIcon size={17} />
        </button>
        <button type="button" className="btn-ghost" onClick={() => onGoToStep(3)}>
          <ArrowLeftIcon size={13} /> Back to Aso Ebi
        </button>
      </div>
    </section>
  );
};
