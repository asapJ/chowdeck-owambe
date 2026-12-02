import React, { useEffect, useMemo, useState } from 'react';
import { ASO_EBI_OPTIONS, EVENT_INFO, REGISTRY_ITEMS } from '../data/eventData';
import type { DeliveryMode, GiftMode } from '../types/owambe';
import { formatNaira } from '../utils/format';
import { buildQrCells } from '../utils/qr';

interface GuestLedgerProps {
  guestName: string;
  guestPhone: string;
  attending: boolean;
  meal: string;
  fabricId: string;
  deliveryMode: DeliveryMode;
  lagosZone: string;
  giftMode: GiftMode;
  cashAmount: number;
  registryItemId: string | null;
  grandTotal: number;
}

export const GuestLedger: React.FC<GuestLedgerProps> = ({
  guestName,
  guestPhone,
  attending,
  meal,
  fabricId,
  deliveryMode,
  lagosZone,
  giftMode,
  cashAmount,
  registryItemId,
  grandTotal,
}) => {
  const [clockText, setClockText] = useState<string>(() =>
    new Date().toLocaleTimeString('en-GB', { hour12: false })
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClockText(new Date().toLocaleTimeString('en-GB', { hour12: false }));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const selectedFabric = ASO_EBI_OPTIONS.find((item) => item.id === fabricId);
  const hasFabric = Boolean(selectedFabric && selectedFabric.price > 0);
  const relayStatus = !hasFabric
    ? 'None Selected'
    : deliveryMode === 'relay'
      ? `Relay → ${lagosZone}`
      : 'Self-Pickup';

  const registryItem = REGISTRY_ITEMS.find((r) => r.id === registryItemId);
  const giftLabel =
    giftMode === 'cash'
      ? cashAmount > 0
        ? `Love Bank (${formatNaira(cashAmount)})`
        : 'None'
      : registryItem
        ? registryItem.title
        : 'None';

  const displayName = guestName.trim() || 'Tunde Bakare';
  const shortMeal = attending ? meal.split('&')[0].trim() : 'Not Attending';

  const qrCells = useMemo(
    () => buildQrCells(`${displayName}|${guestPhone}|${relayStatus}`),
    [displayName, guestPhone, relayStatus]
  );

  return (
    <aside className="ledger-card" aria-label="Verified Guest Pass">
      <div className="ledger-head">
        <div>
          <span className="verified-row">
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                backgroundColor: 'var(--chow-emerald)',
                display: 'inline-block',
              }}
            />
            VERIFIED GUEST PASS
          </span>
          <h2 className="ledger-couple">{EVENT_INFO.couple}</h2>
          <p className="ledger-venue">{EVENT_INFO.passVenueLine}</p>
        </div>
        <div className="live-clock-box">
          <span className="live-tag">WAT</span>
          <strong>{clockText}</strong>
        </div>
      </div>

      <div className="pass-perforation" aria-hidden="true">
        <div className="pass-dashed-line" />
      </div>

      <div className="qr-frame qr-frame--top">
        <div className="qr-box">
          <svg
            width="156"
            height="156"
            viewBox="0 0 21 21"
            shapeRendering="crispEdges"
            role="img"
            aria-label="Gate Entry QR Code"
          >
            <rect width="21" height="21" fill="#FFFFFF" />
            {qrCells.map((cell) => (
              <rect
                key={`${cell.x}-${cell.y}`}
                x={cell.x}
                y={cell.y}
                width="1"
                height="1"
                fill="#0C513F"
              />
            ))}
          </svg>
        </div>
        <span className="qr-caption">
          Single-use dynamic pass • Screenshots flagged at gate
        </span>
      </div>

      <div className="ledger-rows">
        <div className="ledger-row">
          <span className="ledger-row-label">Guest Name</span>
          <span className="ledger-row-val">{displayName}</span>
        </div>
        <div className="ledger-row">
          <span className="ledger-row-label">Seat Status</span>
          <span className="ledger-row-val">
            {attending ? 'Table 14 • VIP' : 'Sending Blessings'}
          </span>
        </div>
        <div className="ledger-row">
          <span className="ledger-row-label">Meal Choice</span>
          <span className="ledger-row-val">{shortMeal}</span>
        </div>
        <div className="ledger-row">
          <span className="ledger-row-label">Aso Ebi Dispatch</span>
          <span className="ledger-row-val green">{relayStatus}</span>
        </div>
        <div className="ledger-row">
          <span className="ledger-row-label">Blessing / Gift</span>
          <span className="ledger-row-val">{giftLabel}</span>
        </div>
      </div>

      <div className="ledger-total-bar">
        <span className="ledger-total-label">Checkout Total (Pass Free)</span>
        <span className="ledger-total-amount">{formatNaira(grandTotal)}</span>
      </div>
    </aside>
  );
};
