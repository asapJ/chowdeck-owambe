import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="footer" aria-label="Site footer">
      <div className="footer-inner">
        <div className="footer-line">
          <span>Prince Opara</span>
          <span className="footer-sep" aria-hidden="true">
            •
          </span>
          <span>Product, Engineering &amp; GTM</span>
          <span className="footer-sep" aria-hidden="true">
            •
          </span>
          <a
            href="mailto:Princeobinnacr9@gmail.com"
            className="footer-link"
          >
            Princeobinnacr9@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
};
