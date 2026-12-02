import React, { useState } from 'react';
import { ASO_EBI_OPTIONS, LAGOS_ZONES, REGISTRY_ITEMS } from '../../data/eventData';
import type { DeliveryMode, GiftMode, StepId } from '../../types/owambe';
import { formatNaira } from '../../utils/format';
import { ArrowLeftIcon, CheckIcon } from '../Icons';

type PaymentMethod = 'card' | 'transfer' | 'wallet';

interface CheckoutSummaryScreenProps {
  attending: boolean;
  fabricId: string;
  deliveryMode: DeliveryMode;
  lagosZone: string;
  giftMode: GiftMode;
  cashAmount: number;
  coverFee: boolean;
  registryItemId: string | null;
  grandTotal: number;
  onPaymentSuccess: () => void;
  onGoToStep: (step: StepId) => void;
}

const PAYMENT_METHODS: Array<{ id: PaymentMethod; label: string; detail: string }> = [
  { id: 'transfer', label: 'Instant Bank Transfer', detail: 'Zero-fee virtual account' },
  { id: 'card', label: 'Debit / Credit Card', detail: 'Visa, Mastercard, Verve' },
  { id: 'wallet', label: 'Chowdeck Wallet', detail: '1-tap balance checkout' },
];

export const CheckoutSummaryScreen: React.FC<CheckoutSummaryScreenProps> = ({
  attending,
  fabricId,
  deliveryMode,
  lagosZone,
  giftMode,
  cashAmount,
  coverFee,
  registryItemId,
  grandTotal,
  onPaymentSuccess,
  onGoToStep,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('transfer');
  const [isProcessing, setIsProcessing] = useState(false);

  const selectedFabric = ASO_EBI_OPTIONS.find((item) => item.id === fabricId);
  const hasFabric = Boolean(selectedFabric && selectedFabric.price > 0);
  const selectedZone = LAGOS_ZONES.find((z) => z.name === lagosZone) ?? LAGOS_ZONES[0];
  const deliveryFee = hasFabric && deliveryMode === 'relay' ? selectedZone.fee : 0;

  const cashFee =
    giftMode === 'cash' && cashAmount > 0 && coverFee
      ? Math.round(cashAmount * 0.02)
      : 0;
  const registryItem =
    giftMode === 'chowstore' && registryItemId
      ? REGISTRY_ITEMS.find((r) => r.id === registryItemId) ?? null
      : null;

  const handleMockPay = () => {
    if (isProcessing) return;
    setIsProcessing(true);
    window.setTimeout(() => {
      setIsProcessing(false);
      onPaymentSuccess();
    }, 900);
  };

  return (
    <section className="screen-animate" aria-label="Order Summary and Payment">
      <div className="page-header">
        <h1 className="page-title">Review &amp; Complete Payment</h1>
      </div>

      <p className="page-lead">
        {attending
          ? 'Complete this mock checkout to confirm your items and unlock your verified gate entry pass.'
          : 'Complete this mock checkout to send your gift and blessings to Tobi & Ada.'}
      </p>

      <div className="checkout-summary-card">
        <div className="checkout-line-items">
          {attending && (
            <div className="checkout-line">
              <div>
                <strong>Gate Entry Pass (Tobi &amp; Ada)</strong>
                <span>WhatsApp QR Pass</span>
              </div>
              <span className="checkout-amount">₦0</span>
            </div>
          )}

          {hasFabric && selectedFabric && (
            <>
              <div className="checkout-line">
                <div>
                  <strong>{selectedFabric.title}</strong>
                  <span>Official Aso Ebi</span>
                </div>
                <span className="checkout-amount">
                  {formatNaira(selectedFabric.price)}
                </span>
              </div>

              <div className="checkout-line">
                <div>
                  <strong>
                    {deliveryMode === 'relay'
                      ? `Chowdeck Relay (${lagosZone})`
                      : 'Aso Ebi Self-Pickup'}
                  </strong>
                  <span>
                    {deliveryMode === 'relay' ? '48-hr Lagos doorstep drop' : 'Pickup at venue'}
                  </span>
                </div>
                <span className="checkout-amount">{formatNaira(deliveryFee)}</span>
              </div>
            </>
          )}

          {giftMode === 'cash' && cashAmount > 0 && (
            <>
              <div className="checkout-line">
                <div>
                  <strong>Love Bank Cash Blessing</strong>
                  <span>100% to Tobi &amp; Ada</span>
                </div>
                <span className="checkout-amount">{formatNaira(cashAmount)}</span>
              </div>
              {cashFee > 0 && (
                <div className="checkout-line">
                  <div>
                    <strong>Convenience Fee (2%)</strong>
                    <span>Covered by you</span>
                  </div>
                  <span className="checkout-amount">{formatNaira(cashFee)}</span>
                </div>
              )}
            </>
          )}

          {registryItem && (
            <div className="checkout-line">
              <div>
                <strong>{registryItem.title}</strong>
                <span>{registryItem.category}</span>
              </div>
              <span className="checkout-amount">
                {formatNaira(registryItem.price)}
              </span>
            </div>
          )}
        </div>

        <div className="checkout-total-row">
          <span>Total Due</span>
          <strong>{formatNaira(grandTotal)}</strong>
        </div>
      </div>

      <div className="field-group" style={{ marginBottom: 22 }}>
        <span className="field-label">Select Mock Payment Method</span>
        <div className="choice-list" role="radiogroup" aria-label="Payment Method">
          {PAYMENT_METHODS.map((method) => {
            const active = paymentMethod === method.id;
            return (
              <button
                key={method.id}
                type="button"
                role="radio"
                aria-checked={active}
                className={`choice-row${active ? ' active' : ''}`}
                onClick={() => setPaymentMethod(method.id)}
                disabled={isProcessing}
              >
                <div>
                  <strong style={{ display: 'block', fontSize: '0.875rem' }}>
                    {method.label}
                  </strong>
                  <span style={{ fontSize: '0.75rem', color: 'var(--ink-secondary)' }}>
                    {method.detail}
                  </span>
                </div>
                <span className="choice-indicator">
                  {active && <CheckIcon size={12} />}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="action-bar mobile-sticky-cta">
        <button
          type="button"
          className="btn-primary"
          onClick={handleMockPay}
          disabled={isProcessing}
          aria-busy={isProcessing}
        >
          <span>
            {isProcessing
              ? 'Processing mock payment...'
              : attending
                ? `Pay ${formatNaira(grandTotal)} & Unlock Pass`
                : `Pay ${formatNaira(grandTotal)} & Send Gift`}
          </span>
          <span className="free-tag">{isProcessing ? 'Wait' : 'Mock Pay'}</span>
        </button>
        <button
          type="button"
          className="btn-ghost"
          onClick={() => onGoToStep(4)}
          disabled={isProcessing}
        >
          <ArrowLeftIcon size={14} /> Back to Gifting
        </button>
      </div>
    </section>
  );
};
