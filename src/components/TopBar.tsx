import React from 'react';

interface TopBarProps {
  onResetHome: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onResetHome }) => {
  return (
    <div className="header-inner">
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
    </div>
  );
};
