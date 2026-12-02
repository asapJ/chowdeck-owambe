import React from 'react';
import { ASO_EBI_OPTIONS, LAGOS_ZONES } from '../../data/eventData';
import type { DeliveryMode, StepId } from '../../types/owambe';
import { formatNaira } from '../../utils/format';
import { ArrowLeftIcon, BikeIcon, CheckIcon } from '../Icons';

interface AsoEbiScreenProps {
  fabricId: string;
  deliveryMode: DeliveryMode;
  lagosZone: string;
  deliveryAddress: string;
  asoTotal: number;
  onSelectFabric: (id: string) => void;
  onSkipAsoEbi: () => void;
  onChangeDeliveryMode: (mode: DeliveryMode) => void;
  onChangeZone: (zone: string) => void;
  onChangeAddress: (address: string) => void;
  onGoToStep: (step: StepId) => void;
}

export const AsoEbiScreen: React.FC<AsoEbiScreenProps> = ({
  fabricId,
  deliveryMode,
  lagosZone,
  deliveryAddress,
  asoTotal,
  onSelectFabric,
  onSkipAsoEbi,
  onChangeDeliveryMode,
  onChangeZone,
  onChangeAddress,
  onGoToStep,
}) => {
  const selectedFabric = ASO_EBI_OPTIONS.find((item) => item.id === fabricId);
  const hasFabric = Boolean(selectedFabric && selectedFabric.price > 0);
  const selectedZone = LAGOS_ZONES.find((z) => z.name === lagosZone) ?? LAGOS_ZONES[0];

  return (
    <section className="screen-animate" aria-label="Order Official Aso Ebi">
      <div className="page-header">
        <h1 className="page-title">Order Official Aso Ebi</h1>
        <button type="button" className="skip-link" onClick={onSkipAsoEbi}>
          Skip
        </button>
      </div>

      <p className="page-lead">
        Skip bank-transfer screenshots and rider stress. Pick your fabric and let{' '}
        <strong>Chowdeck Relay</strong> drop it at your doorstep.
      </p>

      <div className="product-list" role="radiogroup" aria-label="Aso Ebi Options">
        {ASO_EBI_OPTIONS.map((item) => {
          const selected = item.id === fabricId;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={selected}
              className={`product-card${selected ? ' selected' : ''}`}
              onClick={() => onSelectFabric(item.id)}
            >
              <div className={`fabric-swatch ${item.swatchVariant}`}>{item.code}</div>
              <div className="product-info">
                <div className="product-top">
                  <strong>{item.title}</strong>
                  <span className="price-tag">{formatNaira(item.price)}</span>
                </div>
                <p className="product-desc">{item.description}</p>
              </div>
              <span className="choice-indicator">
                {selected && <CheckIcon size={12} />}
              </span>
            </button>
          );
        })}
      </div>

      {hasFabric && (
        <div className="relay-panel">
          <div className="relay-header">
            <div className="relay-title">
              <BikeIcon size={16} />
              <span>CHOWDECK RELAY DISPATCH</span>
            </div>
            <span className="eta-pill">48-Hr Lagos Drop</span>
          </div>

          <div className="segmented-control relay-toggle" role="group" aria-label="Delivery Method">
            <button
              type="button"
              className={`seg-btn${deliveryMode === 'relay' ? ' active' : ''}`}
              aria-pressed={deliveryMode === 'relay'}
              onClick={() => onChangeDeliveryMode('relay')}
            >
              Doorstep Relay (+{formatNaira(selectedZone.fee)})
            </button>
            <button
              type="button"
              className={`seg-btn${deliveryMode === 'pickup' ? ' active' : ''}`}
              aria-pressed={deliveryMode === 'pickup'}
              onClick={() => onChangeDeliveryMode('pickup')}
            >
              Self-Pickup (₦0)
            </button>
          </div>

          {deliveryMode === 'relay' && (
            <div className="relay-fields">
              <div className="form-row-2">
                <label className="field-group">
                  <span className="field-label">Lagos Delivery Zone</span>
                  <select
                    className="select-input"
                    value={lagosZone}
                    onChange={(e) => onChangeZone(e.target.value)}
                  >
                    {LAGOS_ZONES.map((zone) => (
                      <option key={zone.name} value={zone.name}>
                        {zone.name} ({formatNaira(zone.fee)})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="field-group">
                  <span className="field-label">Street Address</span>
                  <input
                    type="text"
                    className="text-input"
                    value={deliveryAddress}
                    onChange={(e) => onChangeAddress(e.target.value)}
                  />
                </label>
              </div>

              <p className="relay-note">
                <CheckIcon size={13} />
                <span>Live WhatsApp rider tracking link sent upon dispatch</span>
              </p>
            </div>
          )}
        </div>
      )}

      <div className="action-bar mobile-sticky-cta">
        <button type="button" className="btn-primary" onClick={() => onGoToStep(4)}>
          <span>Continue to Gifting</span>
          <span className="free-tag">
            {asoTotal > 0 ? formatNaira(asoTotal) : 'Continue'}
          </span>
        </button>
        <button type="button" className="btn-ghost" onClick={() => onGoToStep(2)}>
          <ArrowLeftIcon size={14} /> Back to RSVP
        </button>
      </div>
    </section>
  );
};
