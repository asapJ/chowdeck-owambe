import React, { useMemo } from 'react';
import { ASO_EBI_OPTIONS } from '../../data/eventData';
import type { DeliveryMode } from '../../types/owambe';
import { buildQrCells } from '../../utils/qr';
import { PhoneIcon, TicketIcon } from '../Icons';

interface PassScreenProps {
  guestName: string;
  guestPhone: string;
  fabricId: string;
  deliveryMode: DeliveryMode;
  lagosZone: string;
  onSendWhatsApp: () => void;
  onSaveWallet: () => void;
}

export const PassScreen: React.FC<PassScreenProps> = ({
  guestName,
  guestPhone,
  fabricId,
  deliveryMode,
  lagosZone,
  onSendWhatsApp,
  onSaveWallet,
}) => {
  const selectedFabric = ASO_EBI_OPTIONS.find((item) => item.id === fabricId);
  const hasFabric = Boolean(selectedFabric && selectedFabric.price > 0);
  const relayStatus = !hasFabric
    ? 'None Selected'
    : deliveryMode === 'relay'
      ? `Relay → ${lagosZone}`
      : 'Self-Pickup Ready';

  const displayName = guestName.trim() || 'Tunde Bakare';

  const qrCells = useMemo(
    () => buildQrCells(`${displayName}|${guestPhone}|${relayStatus}`),
    [displayName, guestPhone, relayStatus]
  );

  return (
    <section className="screen-animate" aria-label="Verified Guest Entry Pass">
      <div className="page-header">
        <h1 className="page-title">Your Entry Pass is Ready</h1>
      </div>

      <div className="ledger-card" style={{ marginBottom: 18 }}>
        <div className="qr-frame">
          <div className="qr-box">
            <svg
              width="168"
              height="168"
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
