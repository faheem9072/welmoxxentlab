import { useState, FormEvent } from 'react';
import {
  Building2,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Trash2,
  X,
} from 'lucide-react';
import { ShowcaseItem, SiteSettings } from '../data/catalog';

interface InquiryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedItems: ShowcaseItem[];
  settings: SiteSettings;
  onRemoveItem: (id: string) => void;
}

export function InquiryDrawer({
  isOpen,
  onClose,
  savedItems,
  settings,
  onRemoveItem,
}: InquiryDrawerProps) {
  const [company, setCompany] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [volume, setVolume] = useState('1,000 – 5,000 units (Bulk B2B)');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const buildWhatsAppUrl = () => {
    const itemLines =
      savedItems.length > 0
        ? savedItems
            .map(
              (item) =>
                `- ${item.name} (${item.mode === 'bottles' ? 'Bottle' : 'Box'}, ${item.shortSpec}, ${item.moq})`
            )
            .join('\n')
        : '- General B2B Bulk Packaging Catalog';

    const message = [
      `Hello ${settings.companyName},`,
      `I would like a B2B Bulk Order quotation & sample inquiry.`,
      company ? `Company / Brand: ${company}` : '',
      contactInfo ? `Contact: ${contactInfo}` : '',
      `Order Quantity Tier: ${volume}`,
      `Selected Items:\n${itemLines}`,
      notes ? `Custom Notes: ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    return `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="inquiry-drawer-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="inquiry-drawer" aria-label="B2B Bulk Order Inquiry">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid var(--line)',
            paddingBottom: 16,
          }}
        >
          <div>
            <div className="mono-tag">[B2B Bulk Orders Only]</div>
            <h3 style={{ margin: '4px 0 0', fontSize: 21, fontWeight: 500 }}>
              Wholesale &amp; Sample Inquiry
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry drawer"
            style={{
              width: 36,
              height: 36,
              borderRadius: 999,
              border: '1px solid var(--line)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* B2B Notice & Direct Contact */}
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: '#f2f5f8',
            border: '1px solid #dde6ee',
            fontSize: 12.5,
            lineHeight: 1.5,
            display: 'grid',
            gap: 8,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 600 }}>
            <Building2 size={15} />
            <span>{settings.b2bBadge}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 7, color: '#333' }}>
            <MapPin size={14} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{settings.address}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 500 }}>
            <Phone size={14} />
            <a href={`tel:${settings.phone.replace(/\s+/g, '')}`}>
              {settings.phone}
            </a>
          </div>
        </div>

        {submitted ? (
          <div
            style={{
              padding: 24,
              borderRadius: 16,
              background: 'var(--surface)',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <CheckCircle2 size={32} color="#131313" />
            <h4 style={{ margin: 0, fontSize: 18, fontWeight: 500 }}>
              Bulk Inquiry Ready
            </h4>
            <p
              style={{
                margin: 0,
                fontSize: 13.5,
                color: 'var(--muted)',
                lineHeight: 1.55,
              }}
            >
              Send your selected specification sheet directly to our Kozhikode B2B desk on WhatsApp ({settings.phone}) for immediate bulk pricing and MOQ timelines.
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="bracket-btn is-primary"
              style={{
                textAlign: 'center',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <MessageCircle size={15} /> Send on WhatsApp Now
            </a>
            <button
              type="button"
              className="quick-flip-btn"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
            >
              Return to Showcase
            </button>
          </div>
        ) : (
          <>
            <div>
              <div className="mono-tag" style={{ marginBottom: 10 }}>
                Shortlisted Bulk Items ({savedItems.length})
              </div>
              {savedItems.length === 0 ? (
                <div
                  style={{
                    padding: 14,
                    borderRadius: 12,
                    background: 'var(--surface)',
                    fontSize: 13,
                    color: 'var(--muted)',
                  }}
                >
                  Select any bottles or boxes from the showcase, or submit a
                  direct bulk packaging inquiry below.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {savedItems.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        padding: 10,
                        borderRadius: 12,
                        border: '1px solid var(--line)',
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: 8,
                          objectFit:
                            item.mode === 'bottles' ? 'contain' : 'cover',
                          background: '#fff',
                        }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: 13.5,
                            fontWeight: 500,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {item.name}
                        </div>
                        <div className="mono-tag">
                          {item.mode === 'bottles' ? 'Bottle' : 'Box'} ·{' '}
                          {item.shortSpec} · {item.moq}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        style={{ color: 'var(--muted)', padding: 6 }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: 13 }}
            >
              <div className="form-field">
                <label htmlFor="inq-brand">Business / Fragrance Brand Name</label>
                <input
                  id="inq-brand"
                  type="text"
                  required
                  placeholder="e.g. Al-Noor Perfumes"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="inq-email">Phone / WhatsApp / Business Email</label>
                <input
                  id="inq-email"
                  type="text"
                  required
                  placeholder="+91 ... or name@company.com"
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="inq-qty">B2B Bulk Order Volume</label>
                <select
                  id="inq-qty"
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                >
                  <option>500 – 1,000 units (Starter Bulk MOQ)</option>
                  <option>1,000 – 5,000 units (Bulk B2B)</option>
                  <option>5,000 – 25,000 units (Wholesale Run)</option>
                  <option>25,000+ units (OEM / Custom Mould)</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="inq-notes">Custom Logo &amp; Packaging Notes</label>
                <textarea
                  id="inq-notes"
                  rows={3}
                  placeholder="Bottle ml, box style, hot-foil logo color, delivery city..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div style={{ display: 'grid', gap: 8 }}>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="bracket-btn is-primary"
                  style={{
                    width: '100%',
                    textAlign: 'center',
                    padding: '12px 18px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                  }}
                >
                  <MessageCircle size={15} /> Send Bulk Inquiry on WhatsApp
                </a>
                <button
                  type="submit"
                  className="quick-flip-btn"
                  style={{ justifyContent: 'center', padding: '11px 16px' }}
                >
                  Generate Inquiry Summary
                </button>
              </div>
            </form>
          </>
        )}
      </aside>
    </div>
  );
}
