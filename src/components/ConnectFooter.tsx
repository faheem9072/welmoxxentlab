import { useState, MouseEvent } from 'react';
import {
  ArrowUp,
  Building2,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { ShowcaseMode, SiteSettings } from '../data/catalog';

interface ConnectFooterProps {
  mode: ShowcaseMode;
  settings: SiteSettings;
  onChangeMode: (next: ShowcaseMode) => void;
  onOpenInquiry: () => void;
  onOpenAdmin: () => void;
}

export function ConnectFooter({
  mode,
  settings,
  onChangeMode,
  onOpenInquiry,
  onOpenAdmin,
}: ConnectFooterProps) {
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setPupilOffset({
      x: Math.max(-14, Math.min(14, relX * 26)),
      y: Math.max(-7, Math.min(7, relY * 14)),
    });
  };

  return (
    <footer id="contact" className="footer-section">
      <div className="container">
        {/* Dedicated Business & Location Strip */}
        <div className="contact-detail-band">
          <div className="contact-detail-item">
            <span className="contact-icon-circle">
              <MapPin size={18} />
            </span>
            <div>
              <div className="mono-tag">[Headquarters &amp; Dispatch]</div>
              <div className="contact-detail-value">{settings.address}</div>
            </div>
          </div>

          <div className="contact-detail-item">
            <span className="contact-icon-circle">
              <Phone size={18} />
            </span>
            <div>
              <div className="mono-tag">[B2B Bulk Order Desk]</div>
              <a
                href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                className="contact-detail-value"
              >
                {settings.phone}
              </a>
            </div>
          </div>

          <div className="contact-detail-item">
            <span className="contact-icon-circle">
              <Building2 size={18} />
            </span>
            <div>
              <div className="mono-tag">[Trade Format]</div>
              <div className="contact-detail-value">{settings.b2bBadge}</div>
            </div>
          </div>
        </div>

        <div className="connect-card" onMouseMove={handleMouseMove}>
          <h2 className="connect-headline">
            {settings.footerHeadline} <em>{settings.footerHeadlineAccent}</em>
          </h2>

          <div className="connect-shapes-row">
            <button
              type="button"
              className="shape-circle"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              title="Back to top"
              aria-label="Scroll back to top"
            >
              <ArrowUp size={22} />
            </button>

            <button
              type="button"
              className="shape-pill-red"
              onClick={() =>
                onChangeMode(mode === 'bottles' ? 'boxes' : 'bottles')
              }
            >
              <span>
                Switch to {mode === 'bottles' ? 'Boxes' : 'Bottles'}
              </span>
            </button>

            <button
              type="button"
              className="shape-eye"
              onClick={onOpenInquiry}
              title="Open Bulk Order Inquiry"
              aria-label="Open Bulk Order Inquiry"
            >
              <span className="shape-eye-iris">
                <span
                  className="shape-eye-pupil"
                  style={{
                    transform: `translate(${pupilOffset.x}px, ${pupilOffset.y}px)`,
                  }}
                />
              </span>
            </button>

            <a
              href={`mailto:${settings.email}`}
              className="shape-circle"
              title="Email Welmox International"
              aria-label="Email Welmox International"
            >
              <Mail size={20} />
            </a>

            <a
              href={`https://wa.me/${settings.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="shape-pill-black"
            >
              <MessageCircle size={17} />
              <span>WhatsApp {settings.phone}</span>
            </a>
          </div>
        </div>

        <p className="footer-bottom-note">
          Exclusively B2B Bulk Orders &amp; Wholesale Packaging · Call or
          WhatsApp {settings.phone}
        </p>

        <div className="footer-legal">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img
              src={settings.logoUrl}
              alt={settings.companyName}
              style={{ height: 32, mixBlendMode: 'multiply' }}
            />
            <span>
              © {new Date().getFullYear()} {settings.companyName}™ ·{' '}
              {settings.address}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span className="mono-tag">[B2B Bulk Showcase Only]</span>
            <button
              type="button"
              className="quick-flip-btn"
              onClick={onOpenAdmin}
              style={{ padding: '6px 12px', fontSize: 12 }}
            >
              <Lock size={12} />
              <span>Admin Panel</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
