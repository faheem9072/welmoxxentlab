import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  MapPin,
  Phone,
  Plus,
  Sparkles,
} from 'lucide-react';
import {
  BOTTLE_CATEGORIES,
  BOX_CATEGORIES,
  DEFAULT_STORE,
  ShowcaseItem,
  ShowcaseMode,
  StoreState,
} from './data/catalog';
import { loadStore, persistStore } from './data/storage';
import { SwitchBar } from './components/SwitchBar';
import { SpotlightModal } from './components/SpotlightModal';
import { InquiryDrawer } from './components/InquiryDrawer';
import { ConnectFooter } from './components/ConnectFooter';

const AdminPanel = lazy(() =>
  import('./components/AdminPanel').then((mod) => ({ default: mod.AdminPanel }))
);

export default function App() {
  const isAdminRoute =
    typeof window !== 'undefined' &&
    window.location.pathname.replace(/\/+$/, '').toLowerCase() === '/admin';

  const [store, setStore] = useState<StoreState>(DEFAULT_STORE);
  const [mode, setMode] = useState<ShowcaseMode>('bottles');
  const [category, setCategory] = useState<string>('All');
  const [activeItem, setActiveItem] = useState<ShowcaseItem | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [showFloatingSwitch, setShowFloatingSwitch] = useState(false);

  useEffect(() => {
    const refreshStore = () => {
      loadStore().then((loaded) => {
        setStore(loaded);
      });
    };
    refreshStore();
    const handleFocus = () => refreshStore();
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingSwitch(window.scrollY > 360);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const { bottles, boxes, settings } = store;
  const allItems = useMemo(() => [...bottles, ...boxes], [bottles, boxes]);

  const handleModeChange = (nextMode: ShowcaseMode) => {
    setMode(nextMode);
    setCategory('All');
  };

  const handleSaveStore = async (
    nextState: StoreState,
    adminPin: string,
    newPin?: string
  ) => {
    setStore(nextState);
    return persistStore(nextState, adminPin, newPin);
  };

  if (isAdminRoute) {
    return (
      <Suspense
        fallback={
          <div className="admin-standalone-page">
            <div className="mono-tag">[Loading Admin Studio...]</div>
          </div>
        }
      >
        <AdminPanel
          isOpen
          standalone
          store={store}
          onSaveStore={handleSaveStore}
        />
      </Suspense>
    );
  }

  const currentCollection = mode === 'bottles' ? bottles : boxes;
  const baseCategories =
    mode === 'bottles' ? BOTTLE_CATEGORIES : BOX_CATEGORIES;

  const currentCategories = useMemo(() => {
    const dynamicCats = Array.from(
      new Set(currentCollection.map((item) => item.category).filter(Boolean))
    );
    const merged = [...baseCategories];
    dynamicCats.forEach((cat) => {
      if (!merged.includes(cat)) merged.push(cat);
    });
    return merged;
  }, [baseCategories, currentCollection]);

  const filteredItems = useMemo(() => {
    if (category === 'All') return currentCollection;
    return currentCollection.filter((item) => item.category === category);
  }, [category, currentCollection]);

  const savedItems = useMemo(
    () => allItems.filter((item) => savedIds.includes(item.id)),
    [allItems, savedIds]
  );

  const toggleSaveItem = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const pairingShowcases = useMemo(() => {
    const pairs: {
      title: string;
      subtitle: string;
      bottle: ShowcaseItem;
      box: ShowcaseItem;
    }[] = [];

    for (const bottle of bottles) {
      if (!bottle.pairedId) continue;
      const box = boxes.find((b) => b.id === bottle.pairedId);
      if (box) {
        pairs.push({
          title: bottle.collection || `${bottle.name} Set`,
          subtitle: `${bottle.name} + ${box.name}`,
          bottle,
          box,
        });
      }
      if (pairs.length >= 3) break;
    }
    return pairs;
  }, [bottles, boxes]);

  const featuredLeftItem =
    (mode === 'bottles' ? bottles[1] || bottles[0] : boxes[1] || boxes[0]) ||
    currentCollection[0];
  const featuredRightItem =
    (mode === 'bottles' ? bottles[7] || bottles[0] : boxes[6] || boxes[0]) ||
    currentCollection[0];

  return (
    <div id="top">
      {/* Top B2B & Kozhikode Location Ribbon */}
      <div className="b2b-topbar">
        <div className="container b2b-topbar-inner">
          <div className="b2b-pill-badge">
            <Building2 size={13} />
            <span>{settings.b2bBadge}</span>
          </div>

          <div className="b2b-topbar-contacts">
            <span className="b2b-contact-span">
              <MapPin size={13} />
              <span>{settings.address}</span>
            </span>
            <a
              href={`tel:${settings.phone.replace(/\s+/g, '')}`}
              className="b2b-contact-link"
            >
              <Phone size={13} />
              <span>{settings.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a
            href="#top"
            className="brand-link"
            aria-label={`${settings.companyName} Home`}
          >
            <div className="brand-logo-wrap">
              <img
                src={settings.logoUrl}
                alt={settings.companyName}
                className="brand-logo-img"
              />
            </div>
          </a>

          <nav className="header-nav" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#catalog">Showcase</a>
            <button
              type="button"
              className="nav-link"
              onClick={() => {
                handleModeChange('bottles');
                document
                  .getElementById('catalog')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Bottles
            </button>
            <button
              type="button"
              className="nav-link"
              onClick={() => {
                handleModeChange('boxes');
                document
                  .getElementById('catalog')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Boxes
            </button>
            <a href="#pairings">Pairings</a>
            <a href="#contact">Contact</a>
          </nav>

          <button
            type="button"
            className="header-inquiry-btn"
            onClick={() => setInquiryOpen(true)}
          >
            <span>Bulk Inquiry [{savedIds.length}]</span>
          </button>
        </div>
      </header>

      {/* Primary Bottles <-> Boxes Switch Dock */}
      <section className="switch-dock" aria-label="Showcase Mode Switcher">
        <div className="container switch-dock-inner">
          <div className="switch-caption">
            <span className="switch-kicker">B2B Bulk Showcase</span>
            <span className="mono-tag">
              [{mode === 'bottles' ? 'Glass Flacons & Caps' : 'Rigid & Luxury Boxes'} · Wholesale Only]
            </span>
          </div>

          <SwitchBar
            mode={mode}
            onChangeMode={handleModeChange}
            bottleCount={bottles.length}
            boxCount={boxes.length}
          />
        </div>
      </section>

      <main>
        {/* Row 1: Horizontal Lineup Strip (mirrors perf. NEW ARRIVALS strip) */}
        <section className="lineup-section" aria-label="Featured lineup strip">
          <div className="container">
            <div className="lineup-row">
              <div className="lineup-label-col">
                <h1 className="lineup-title">
                  {mode === 'bottles' ? 'BOTTLE LINEUP' : 'BOX ARCHIVE'}
                </h1>
                <span className="lineup-sub">
                  {mode === 'bottles'
                    ? `${String(bottles.length).padStart(2, '0')} Bulk Flacons`
                    : `${String(boxes.length).padStart(2, '0')} Rigid Boxes`}
                </span>
              </div>

              <div className="lineup-strip">
                {currentCollection.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="lineup-thumb-btn"
                    onClick={() => setActiveItem(item)}
                  >
                    <div
                      className={`lineup-thumb-img-wrap ${
                        mode === 'boxes' ? 'is-box' : ''
                      }`}
                    >
                      <img src={item.image} alt={item.name} loading="lazy" />
                    </div>
                    <span className="lineup-thumb-name">{item.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Row 2: Split Editorial Hero Banners (exact perf. split visual) */}
        <section className="split-hero" aria-label="Editorial highlights">
          <button
            type="button"
            className="hero-panel hero-panel-left"
            onClick={() => featuredLeftItem && setActiveItem(featuredLeftItem)}
          >
            <img
              src={settings.heroLeftImage}
              alt="Welmox bespoke B2B fragrance packaging"
              className="hero-panel-bg"
            />
            <div className="hero-panel-scrim-left" />

            <div className="hero-panel-content">
              <span className="hero-kicker">
                {mode === 'bottles'
                  ? 'B2B BULK FLACONRY'
                  : 'WHOLESALE COFFRETS'}
              </span>
              <p className="hero-copy">{settings.b2bBannerText}</p>
            </div>

            {featuredLeftItem && (
              <span className="hero-panel-cta">
                Inspect {featuredLeftItem.name} <ArrowRight size={14} />
              </span>
            )}
          </button>

          <button
            type="button"
            className="hero-panel hero-panel-right"
            onClick={() => featuredRightItem && setActiveItem(featuredRightItem)}
          >
            <img
              src={
                mode === 'bottles'
                  ? settings.heroRightBottleImage
                  : settings.heroRightBoxImage
              }
              alt="Signature bulk luxury fragrance edition"
              className="hero-panel-bg"
            />
            <div className="hero-panel-scrim-right" />

            {featuredRightItem && (
              <span className="hero-panel-cta">
                Inspect {featuredRightItem.name} <ArrowRight size={14} />
              </span>
            )}

            <div className="hero-panel-content">
              <span className="hero-kicker">BULK SIGNATURE SERIES</span>
              <p className="hero-copy">
                {mode === 'bottles'
                  ? 'Direct factory supply for perfume fillers & private labels — custom caps, screen printing, and bulk MOQ runs.'
                  : 'Satin-lined duo coffrets and magnetic presentation boxes engineered in wholesale quantities for fragrance brands.'}
              </p>
            </div>
          </button>
        </section>

        {/* Row 3: Staggered Editorial Catalog Grid (mirrors Image 3) */}
        <section id="catalog" className="catalog-section">
          <div className="container">
            <div className="catalog-header">
              <div className="catalog-heading-wrap">
                <span className="mono-tag">
                  [Welmox B2B Bulk Showcase] &nbsp; [{mode === 'bottles' ? 'Perfume Bottles' : 'Perfume Boxes'}]
                </span>
                <h2 className="catalog-title">
                  {mode === 'bottles'
                    ? 'Perfume Bottles — Bulk Catalog'
                    : 'Perfume Boxes — Bulk Catalog'}
                </h2>
                <p className="catalog-subtitle">
                  {mode === 'bottles'
                    ? 'Wholesale flint & frosted glass flacons supplied strictly for B2B bulk orders with custom branding.'
                    : 'Rigid magnetic boxes, angled shoulders, ribbon drawers & cylinder tubes manufactured for B2B bulk runs.'}
                </p>
              </div>

              <div className="filter-pills" role="group" aria-label="Filter collection">
                {currentCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`filter-pill ${
                      category === cat ? 'is-active' : ''
                    }`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="editorial-grid">
              {filteredItems.map((item, idx) => {
                const isSaved = savedIds.includes(item.id);
                const staggerClass =
                  idx % 3 === 1
                    ? 'is-staggered'
                    : idx % 2 === 1
                    ? 'is-staggered-md'
                    : '';

                return (
                  <article
                    key={item.id}
                    className={`editorial-card ${staggerClass}`}
                  >
                    <button
                      type="button"
                      className={`editorial-card-media ${
                        item.mode === 'boxes' ? 'is-box-card' : ''
                      }`}
                      onClick={() => setActiveItem(item)}
                      aria-label={`View specifications for ${item.name}`}
                    >
                      <img src={item.image} alt={item.name} loading="lazy" />
                      <span className="editorial-card-overlay-pill">
                        {item.moq} · Specs
                      </span>
                    </button>

                    <div className="editorial-card-meta">
                      <div className="editorial-card-title-row">
                        <h3 className="editorial-card-name">{item.name}</h3>
                        <span className="editorial-card-spec">
                          {item.shortSpec} · {item.moq}
                        </span>
                      </div>
                    </div>

                    <p className="editorial-card-sub">{item.subtitle}</p>

                    <div className="card-actions-bar">
                      <button
                        type="button"
                        className="card-link-btn"
                        onClick={() => setActiveItem(item)}
                      >
                        Inspect details <ArrowRight size={13} />
                      </button>

                      <button
                        type="button"
                        className={`card-save-btn ${isSaved ? 'is-saved' : ''}`}
                        onClick={() => toggleSaveItem(item.id)}
                      >
                        {isSaved ? (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <Check size={11} /> In Bulk List
                          </span>
                        ) : (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <Plus size={11} /> Bulk Quote
                          </span>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Row 4: Complete Packaging Pairings (Bottle + Box Together) */}
        {pairingShowcases.length > 0 && (
          <section id="pairings" className="pairing-section">
            <div className="container">
              <div className="catalog-header" style={{ marginBottom: 12 }}>
                <div className="catalog-heading-wrap">
                  <span className="mono-tag">[Unified B2B Packaging System]</span>
                  <h2 className="catalog-title">Bottle &amp; Box Pairings</h2>
                  <p className="catalog-subtitle">
                    Source matched glass flacons and custom-fitted rigid boxes
                    together in unified bulk shipments.
                  </p>
                </div>
                <button
                  type="button"
                  className="quick-flip-btn"
                  onClick={() =>
                    handleModeChange(mode === 'bottles' ? 'boxes' : 'bottles')
                  }
                >
                  <Sparkles size={14} />
                  <span>
                    Currently viewing{' '}
                    {mode === 'bottles' ? 'Bottles' : 'Boxes'} · Switch
                  </span>
                </button>
              </div>

              <div className="pairing-grid">
                {pairingShowcases.map((pair) => (
                  <div key={pair.title} className="pairing-card">
                    <div className="pairing-visuals">
                      <button
                        type="button"
                        className="pairing-img-box is-bottle"
                        onClick={() => setActiveItem(pair.bottle)}
                        title={`Inspect ${pair.bottle.name}`}
                      >
                        <img src={pair.bottle.image} alt={pair.bottle.name} />
                      </button>
                      <button
                        type="button"
                        className="pairing-img-box"
                        onClick={() => setActiveItem(pair.box)}
                        title={`Inspect ${pair.box.name}`}
                      >
                        <img src={pair.box.image} alt={pair.box.name} />
                      </button>
                    </div>
                    <div>
                      <h3
                        style={{
                          margin: '0 0 4px',
                          fontSize: 18,
                          fontWeight: 500,
                        }}
                      >
                        {pair.title}
                      </h3>
                      <p
                        style={{
                          margin: 0,
                          fontSize: 13,
                          color: 'var(--muted)',
                        }}
                      >
                        {pair.subtitle}
                      </p>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        gap: 14,
                        fontSize: 12.5,
                        fontWeight: 500,
                      }}
                    >
                      <button
                        type="button"
                        className="card-link-btn"
                        onClick={() => setActiveItem(pair.bottle)}
                      >
                        View Bottle →
                      </button>
                      <button
                        type="button"
                        className="card-link-btn"
                        onClick={() => setActiveItem(pair.box)}
                      >
                        View Box →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Row 5: About & Craftsmanship */}
        <section id="about" className="craft-section">
          <div className="container craft-grid">
            <div>
              <span className="mono-tag">[{settings.companyName}™ · B2B BULK]</span>
              <h2
                className="catalog-title"
                style={{ marginTop: 10, marginBottom: 16 }}
              >
                {settings.aboutTitle}
              </h2>
              <p
                style={{
                  fontSize: 15,
                  color: 'var(--muted)',
                  lineHeight: 1.65,
                  margin: '0 0 24px',
                }}
              >
                {settings.aboutDescription}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <button
                  type="button"
                  className="bracket-btn is-primary"
                  onClick={() => setInquiryOpen(true)}
                >
                  Request B2B Bulk Quote
                </button>
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                  className="quick-flip-btn"
                >
                  <Phone size={14} /> Call {settings.phone}
                </a>
              </div>
            </div>

            <div className="craft-pillars">
              <div className="craft-pillar">
                <h4>Strictly B2B Bulk Supply</h4>
                <p>
                  Dedicated wholesale &amp; contract supply starting from 500+
                  units per SKU—engineered for perfume brands and fillers.
                </p>
              </div>
              <div className="craft-pillar">
                <h4>Precision Flint &amp; Frosted Glass</h4>
                <p>
                  50 ml to 100 ml heavy-base flacons with FEA-15 crimp necks,
                  acid-etched frosts, smoked tints, and metallic caps.
                </p>
              </div>
              <div className="craft-pillar">
                <h4>1200–1500 gsm Rigid Boxes</h4>
                <p>
                  Magnetic flip coffrets, angled shoulder boxes, ribbon
                  drawers, and rolled-rim cylindrical tubes with custom foil.
                </p>
              </div>
              <div className="craft-pillar">
                <h4>Kozhikode Dispatch Hub</h4>
                <p>{settings.address}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Card */}
      <ConnectFooter
        mode={mode}
        settings={settings}
        onChangeMode={handleModeChange}
        onOpenInquiry={() => setInquiryOpen(true)}
      />

      {/* Sticky Floating Bottles <-> Boxes Switch Pill */}
      <div
        className={`floating-switch ${showFloatingSwitch ? 'is-visible' : ''}`}
      >
        <SwitchBar
          mode={mode}
          onChangeMode={handleModeChange}
          bottleCount={bottles.length}
          boxCount={boxes.length}
          compact
        />
      </div>

      {/* 3-Column Product Detail Spotlight Modal */}
      <SpotlightModal
        item={activeItem}
        allItems={allItems}
        savedIds={savedIds}
        settings={settings}
        onClose={() => setActiveItem(null)}
        onSelectItem={(next) => setActiveItem(next)}
        onToggleSave={toggleSaveItem}
        onOpenInquiry={() => setInquiryOpen(true)}
      />

      {/* B2B Bulk Inquiry Drawer */}
      <InquiryDrawer
        isOpen={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
        savedItems={savedItems}
        settings={settings}
        onRemoveItem={toggleSaveItem}
      />
    </div>
  );
}
