import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Box,
  Check,
  Crown,
  Droplets,
  Layers,
  Lock,
  Plus,
  Sparkles,
  Stamp,
} from 'lucide-react';
import { ShowcaseItem, SiteSettings, SpecBadge } from '../data/catalog';

interface SpotlightModalProps {
  item: ShowcaseItem | null;
  allItems: ShowcaseItem[];
  savedIds: string[];
  settings: SiteSettings;
  onClose: () => void;
  onSelectItem: (item: ShowcaseItem) => void;
  onToggleSave: (id: string) => void;
  onOpenInquiry: () => void;
}

function renderBadgeIcon(icon: SpecBadge['icon']) {
  const props = { size: 17, strokeWidth: 1.7 };
  switch (icon) {
    case 'glass':
      return <Droplets {...props} />;
    case 'cap':
      return <Crown {...props} />;
    case 'capacity':
      return <Sparkles {...props} />;
    case 'neck':
      return <Layers {...props} />;
    case 'finish':
      return <Award {...props} />;
    case 'board':
      return <Box {...props} />;
    case 'foil':
      return <Stamp {...props} />;
    case 'insert':
      return <Layers {...props} />;
    case 'closure':
      return <Lock {...props} />;
    case 'custom':
    default:
      return <Sparkles {...props} />;
  }
}

export function SpotlightModal({
  item,
  allItems,
  savedIds,
  settings,
  onClose,
  onSelectItem,
  onToggleSave,
  onOpenInquiry,
}: SpotlightModalProps) {
  const [activeImage, setActiveImage] = useState<string>('');

  useEffect(() => {
    if (item) {
      setActiveImage(item.image);
    }
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  if (!item) return null;

  const isSaved = savedIds.includes(item.id);
  const pairedItem = item.pairedId
    ? allItems.find((entry) => entry.id === item.pairedId)
    : undefined;

  return (
    <div
      className="spotlight-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.name} specification showcase`}
    >
      <div className="spotlight-topbar">
        <div className="container spotlight-topbar-inner">
          <button
            type="button"
            className="spotlight-close-btn"
            onClick={onClose}
          >
            <ArrowLeft size={15} />
            <span>Back to Showcase</span>
          </button>

          <img
            src={settings.logoUrl}
            alt={settings.companyName}
            style={{ height: 36, objectFit: 'contain', mixBlendMode: 'multiply' }}
          />

          <button
            type="button"
            className="header-inquiry-btn"
            onClick={() => {
              onClose();
              onOpenInquiry();
            }}
          >
            Bulk Inquiry [{savedIds.length}]
          </button>
        </div>
      </div>

      <div className="container spotlight-body">
        <div className="spotlight-top-meta">
          <div className="mono-tag">
            [Showcase] &nbsp; [{item.mode === 'bottles' ? 'Perfume Bottles' : 'Perfume Boxes'}] &nbsp; [{item.collection}]
          </div>

          <div className="spotlight-thumbs" aria-label="Product views">
            {item.gallery.map((imgSrc, idx) => (
              <button
                key={imgSrc + idx}
                type="button"
                className={`spotlight-thumb-btn ${
                  activeImage === imgSrc ? 'is-active' : ''
                }`}
                onClick={() => setActiveImage(imgSrc)}
              >
                <img src={imgSrc} alt={`${item.name} view ${idx + 1}`} />
              </button>
            ))}
          </div>

          <div className="mono-tag" style={{ textAlign: 'right' }}>
            [B2B Bulk · {item.moq}]
          </div>
        </div>

        <div className="spotlight-grid">
          <div>
            <h2 className="spotlight-title">{item.name}</h2>
            <p className="spotlight-subtitle">
              {item.subtitle} · <strong>{item.moq}</strong>
            </p>

            <div className="spotlight-badges-row">
              {item.badges.map((badge) => (
                <div key={badge.label} className="spec-badge-box">
                  {renderBadgeIcon(badge.icon)}
                  <span className="spec-badge-label">{badge.label}</span>
                  <span className="spec-badge-val">{badge.value}</span>
                </div>
              ))}
            </div>

            <ul className="spotlight-bullets">
              <li>
                <strong>• Primary:</strong> {item.specs.primary}
              </li>
              <li>
                <strong>• Closure:</strong> {item.specs.closure}
              </li>
              <li>
                <strong>• Finish:</strong> {item.specs.finish}
              </li>
            </ul>

            <p className="spotlight-desc">{item.description}</p>

            <div className="spotlight-bracket-links">
              <button
                type="button"
                className="bracket-btn is-primary"
                onClick={() => onToggleSave(item.id)}
              >
                {isSaved ? (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Check size={14} /> Added to Bulk Inquiry
                  </span>
                ) : (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Plus size={14} /> Add to Bulk Inquiry
                  </span>
                )}
              </button>

              {pairedItem && (
                <button
                  type="button"
                  className="bracket-btn"
                  onClick={() => onSelectItem(pairedItem)}
                >
                  [Paired {pairedItem.mode === 'boxes' ? 'box' : 'bottle'}:{' '}
                  {pairedItem.name}{' '}
                  <ArrowRight
                    size={12}
                    style={{ display: 'inline', verticalAlign: 'middle' }}
                  />
                  ]
                </button>
              )}
            </div>
          </div>

          <div className="spotlight-center-stage">
            <img src={activeImage || item.image} alt={item.name} />
          </div>

          <div className="spotlight-notes-col">
            {item.notes.map((note, idx) => (
              <div key={idx} className="note-card">
                <p className="note-quote">{note.quote}</p>
                <div className="note-author">
                  <div>{note.date}</div>
                  <div>{note.author}</div>
                </div>
              </div>
            ))}

            <div
              style={{
                padding: '18px',
                borderRadius: 14,
                background: 'var(--surface)',
              }}
            >
              <div className="mono-tag" style={{ marginBottom: 6 }}>
                [B2B Bulk Supply · {settings.phone}]
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: 13,
                  color: '#333',
                  lineHeight: 1.55,
                }}
              >
                Supplied exclusively in B2B bulk quantities ({item.moq}) with
                custom logo hot-foil stamping, Pantone wraps, and private-label
                customization from {settings.companyName}, Kozhikode.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
