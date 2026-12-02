import React from 'react';
import { REGISTRY_ITEMS } from '../../data/eventData';
import type { GiftMode, StepId } from '../../types/owambe';
import { formatNaira } from '../../utils/format';
import { ArrowLeftIcon, CheckIcon, PhoneIcon, TicketIcon } from '../Icons';

interface PassScreenProps {
  attending: boolean;
  guestName: string;
  giftMode: GiftMode;
  cashAmount: number;
  blessingNote: string;
  registryItemId: string | null;
  grandTotal: number;
  onSendWhatsApp: () => void;
  onSaveWallet: () => void;
  onGoToStep: (step: StepId) => void;
}

export const PassScreen: React.FC<PassScreenProps> = ({
  attending,
  guestName,
  giftMode,
  cashAmount,
  blessingNote,
  registryItemId,
  grandTotal,
  onSendWhatsApp,
  onSaveWallet,
  onGoToStep,
}) => {
  const displayName = guestName.trim() || 'Friend';
  const hasPaidContribution = grandTotal > 0;
  const registryItem = REGISTRY_ITEMS.find((r) => r.id === registryItemId);

  const contributionSummary =
    giftMode === 'cash' && cashAmount > 0
      ? `${formatNaira(cashAmount)} Love Bank blessing`
      : registryItem
        ? registryItem.title
        : hasPaidContribution
          ? `${formatNaira(grandTotal)} order`
          : null;

  if (!attending) {
    return (
      <section className="screen-animate" aria-label="Thank You">
        <div className="page-header">
          <h1 className="page-title">
            {hasPaidContribution
              ? 'Thank You for Your Blessing'
              : 'Blessings Sent to Tobi & Ada'}
          </h1>
        </div>

        <div className="checkout-summary-card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <span
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                backgroundColor: 'var(--bg-tint-green)',
                color: 'var(--chow-sea-green)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <CheckIcon size={15} />
            </span>
            <strong style={{ fontSize: '1rem', color: 'var(--chow-forest)' }}>
              {hasPaidContribution
                ? `We appreciate you, ${displayName}!`
                : `Thank you for letting us know, ${displayName}.`}
            </strong>
          </div>

          <p style={{ fontSize: '0.9375rem', color: 'var(--ink-secondary)', marginBottom: 12 }}>
            {hasPaidContribution
              ? `Your contribution (${contributionSummary}) has been received for Tobi & Ada. Since you won't be attending in person, no gate entry pass was issued.`
              : "Your warm wishes have been recorded for Tobi & Ada. Since you won't be attending in person, no gate entry pass was issued."}
          </p>

          {hasPaidContribution && blessingNote.trim() && (
            <div
              style={{
                padding: '12px 14px',
                backgroundColor: 'var(--bg-canvas)',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-hairline)',
                fontSize: '0.875rem',
                color: 'var(--ink-primary)',
              }}
            >
              <span
                style={{
                  display: 'block',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: 'var(--ink-muted)',
                  marginBottom: 2,
                }}
              >
                Your Note to the Couple
              </span>
              &ldquo;{blessingNote}&rdquo;
            </div>
          )}
        </div>

        <div className="action-bar">
          {hasPaidContribution ? (
            <button type="button" className="btn-primary" onClick={onSendWhatsApp}>
              <span>Send Receipt to WhatsApp</span>
              <PhoneIcon size={16} />
            </button>
          ) : (
            <button type="button" className="btn-primary" onClick={() => onGoToStep(4)}>
              <span>Send a Gift or Blessing</span>
              <span className="free-tag">Optional</span>
            </button>
          )}
          <button type="button" className="btn-ghost" onClick={() => onGoToStep(1)}>
            <ArrowLeftIcon size={14} /> Back to Invitation
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="screen-animate" aria-label="Verified Guest Entry Pass">
      <div className="page-header">
        <h1 className="page-title">
          {hasPaidContribution
            ? 'Thank You & Your Pass is Ready'
            : 'Your Entry Pass is Ready'}
        </h1>
      </div>

      {hasPaidContribution && (
        <div
          className="recovery-perk-card"
          style={{
            backgroundColor: 'var(--bg-tint-green)',
            borderColor: 'var(--chow-sea-green)',
            marginBottom: 16,
          }}
        >
          <span
            className="perk-badge"
            style={{ backgroundColor: 'var(--chow-sea-green)', color: '#FFFFFF' }}
          >
            CONTRIBUTION RECEIVED
          </span>
          <p>
            Thank you, <strong>{displayName}</strong>! Your{' '}
            <strong>{contributionSummary}</strong> ({formatNaira(grandTotal)}) is confirmed.
          </p>
        </div>
      )}

      <p className="page-lead">
        Present your dynamic QR pass at Landmark Event Centre, VI. Keep this tab open
        or send a copy to your WhatsApp.
      </p>

      <div className="pass-actions-row">
        <button type="button" className="btn-whatsapp" onClick={onSendWhatsApp}>
          <PhoneIcon size={15} />
          <span>Send to WhatsApp</span>
        </button>
        <button type="button" className="btn-wallet" onClick={onSaveWallet}>
          <TicketIcon size={15} />
          <span>Add to Wallet</span>
        </button>
      </div>

      <div className="recovery-perk-card">
        <span className="perk-badge">SUNDAY RECOVERY PERK</span>
        <p>
          <strong>₦2,000 off your Sunday Jollof or Amala</strong> on the Chowdeck app
          unlocks automatically once you check in at the reception.
        </p>
      </div>

      <p className="pilot-footnote">
        Concept Prototype built for <strong>Chowdeck</strong> • Ready for Q1 Jan 2027 Lagos Pilot
      </p>
    </section>
  );
};
