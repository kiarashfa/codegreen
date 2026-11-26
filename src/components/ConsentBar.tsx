import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { GA_MEASUREMENT_ID } from '../config/measurement-id';
import { initConsent } from '../lib/consent';
import './ConsentBar.css';

// Cookie bar for Google Analytics. Nothing from Google loads until the visitor accepts.
export default function ConsentBar() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    initConsent(GA_MEASUREMENT_ID, bar.current);
  }, []);
  return (
    <div
      ref={bar}
      className="consent consent--edge consent--bd-topAccent consent--up consent--lead-caps"
      data-consent
      role="region"
      aria-label="Cookie consent"
      hidden
    >
      <div className="consent-in">
        <p className="consent-text">
          <strong className="consent-lead">
            <span className="consent-pfx">&gt;&nbsp;</span>There is no cookie, unless you accept
          </strong>{' '}
          This website uses Google Analytics to measure traffic. The cookie is set only with your
          consent, and you can change your choice at any time.{' '}
          <Link className="consent-link" to="/about#privacy">
            Privacy
          </Link>
          <span className="consent-cur"></span>
        </p>
        <div className="consent-btns">
          <button type="button" className="consent-b" data-consent-choice="denied">
            Reject
          </button>
          <button type="button" className="consent-b" data-consent-choice="granted">
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
