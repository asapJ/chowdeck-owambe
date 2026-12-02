import React, { useEffect, useMemo, useState } from 'react';
import { ASO_EBI_OPTIONS, EVENT_INFO } from '../../data/eventData';
import type { DeliveryMode } from '../../types/owambe';
import { buildQrCells } from '../../utils/qr';
import { PhoneIcon, TicketIcon } from '../Icons';

interface PassScreenProps {
  guestName: string;
  guestPhone: string;
  attending: boolean;
  meal: string;
  fabricId: string;
  deliveryMode: DeliveryMode;
  lagosZone: string;
  onSendWhatsApp: () => void;
  onSaveWallet: () => void;
}

export const PassScreen: React.FC<PassScreenProps> = ({
  guestName,
  guestPhone,
  attending,
  meal,
  fabricId,
  deliveryMode,
  lagosZone,
  onSendWhatsApp,
  onSaveWallet,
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
      : 'Self-Pickup Ready';

  const displayName = guestName.trim() || 'Tunde Bakare';
  const shortMeal = attending ? meal.split('&')[0].trim() : 'Not Attending';

  const qrCells = useMemo(
    () => buildQrCells(`${displayName}|${guestPhone}|${relayStatus}`),
    [displayName, guestPhone, relayStatus]
  );

  return (
    <section className="screen-animate" aria-label="Verified Guest Entry Pass">
      <div className="pass-card">
        <div className="pass-top">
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
            <h2 className="pass-couple">{EVENT_INFO.couple}</h2>
            <p className="pass-venue">{EVENT_INFO.passVenueLine}</p>
          </div>
          <div className="live-clock-box">
            <span className="live-tag">LIVE PASS</span>
            <strong>{clockText}</strong>
          </div>
        </div>

        <div className="pass-perforation" aria-hidden="true">
          <div className="pass-dashed-line" />
        </div>

        <div className="pass-details-grid">
          <div>
            <span className="p-label">GUEST NAME</span>
            <strong>{displayName}</strong>
          </div>
          <div>
            <span className="p-label">SEAT ASSIGNMENT</span>
            <strong>{attending ? 'Table 14 • VIP' : 'Blessing Sent'}</strong>
          </div>
          <div>
            <span className="p-label">MEAL SELECTED</span>
            <strong>{shortMeal}</strong>
          </div>
          <div>
            <span className="p-label">ASO EBI DISPATCH</span>
            <strong className="emerald-text">{relayStatus}</strong>
          </div>
        </div>

        <div className="qr-frame">
          <div className="qr-box">
            <svg
              width="142"
              height="142"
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
      </div>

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
