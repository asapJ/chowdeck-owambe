import React from 'react';
import { PhoneIcon } from './Icons';

interface TopBarProps {
  onResetHome: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onResetHome }) => {
  return (
    <header className="top-bar">
      <button
        type="button"
        className="brand-lockup"
        onClick={onResetHome}
        title="Back to Invite"
      >
        <span className="brand-dot" aria-hidden="true" />
        <span className="brand-name">Chowdeck</span>
        <span className="brand-sub">Owambe</span>
      </button>

      <div className="wa-badge" title="No app install required">
        <PhoneIcon size={12} />
        <span>WhatsApp Web Flow</span>
      </div>
    </header>
  );
};
