import { useState, ChangeEvent, FormEvent } from 'react';
import {
  Check,
  Download,
  ImagePlus,
  KeyRound,
  Layers,
  Lock,
  Plus,
  RotateCcw,
  Settings,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  BOTTLE_CATEGORIES,
  BOX_CATEGORIES,
  DEFAULT_STORE,
  ShowcaseItem,
  ShowcaseMode,
  SiteSettings,
  StoreState,
} from '../data/catalog';
import { uploadImageAsset, verifyAdminPin } from '../data/storage';

interface AdminPanelProps {
  isOpen: boolean;
  standalone?: boolean;
  onClose?: () => void;
  store: StoreState;
  onSaveStore: (
    next: StoreState,
    adminPin: string,
    newPin?: string
  ) => Promise<{ syncedToCloud: boolean; error?: string }>;
}

type AdminTab = 'catalog' | 'business' | 'backup';

function createEmptyItem(mode: ShowcaseMode): ShowcaseItem {
  const id = `${mode}-${Date.now()}`;
  return {
    id,
    mode,
    name: mode === 'bottles' ? 'New Perfume Bottle' : 'New Perfume Box',
    shortSpec: mode === 'bottles' ? '100 ml' : 'Magnetic Rigid',
    moq: 'MOQ 500 pcs',
    category: mode === 'bottles' ? 'Heavy Flint' : 'Magnetic & Hinged',
    collection: 'Bespoke Series',
    subtitle:
      mode === 'bottles'
        ? 'Custom Glass Fragrance Flacon'
        : 'Luxury Rigid Presentation Box',
    image:
      mode === 'bottles'
        ? '/images/bottles/bottle-amber-square.jpg'
        : '/images/boxes/box-navy-magnetic.jpg',
    gallery: [
      mode === 'bottles'
        ? '/images/bottles/bottle-amber-square.jpg'
        : '/images/boxes/box-navy-magnetic.jpg',
    ],
    specs: {
      primary:
        mode === 'bottles'
          ? 'Extra-flint heavy glass construction'
          : '1400 gsm rigid greyboard with textured paper wrap',
      closure:
        mode === 'bottles'
          ? 'Weighted metallic overcap'
          : 'Concealed magnetic closure',
      finish:
        mode === 'bottles'
          ? 'FEA 15mm crimp neck, custom foil-ready'
          : 'Hot-foil logo stamping & custom bottle insert',
    },
    badges:
      mode === 'bottles'
        ? [
            { label: 'Volume', value: '100 ml', icon: 'capacity' },
            { label: 'Glass', value: 'Extra Flint', icon: 'glass' },
            { label: 'Neck', value: 'FEA 15mm', icon: 'neck' },
            { label: 'Cap', value: 'Custom Metal', icon: 'cap' },
            { label: 'Finish', value: 'Polished', icon: 'finish' },
            { label: 'Bulk', value: 'MOQ 500', icon: 'custom' },
          ]
        : [
            { label: 'Board', value: '1400 gsm', icon: 'board' },
            { label: 'Closure', value: 'Magnetic', icon: 'closure' },
            { label: 'Foil', value: 'Hot Gold', icon: 'foil' },
            { label: 'Insert', value: 'Velvet / EVA', icon: 'insert' },
            { label: 'Wrap', value: 'Textured', icon: 'finish' },
            { label: 'Bulk', value: 'MOQ 500', icon: 'custom' },
          ],
    description:
      'Available exclusively for B2B bulk manufacturing orders with custom brand logo application and tailored finishes.',
    notes: [
      {
        quote: 'Engineered for high-volume fragrance brand launches.',
        author: 'Welmox Production',
        date: 'B2B Specification',
      },
    ],
  };
}

export function AdminPanel({
  isOpen,
  standalone = false,
  onClose,
  store,
  onSaveStore,
}: AdminPanelProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [sessionPin, setSessionPin] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [newPinInput, setNewPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [verifying, setVerifying] = useState(false);

  const [tab, setTab] = useState<AdminTab>('catalog');
  const [catalogMode, setCatalogMode] = useState<ShowcaseMode>('bottles');
  const [draft, setDraft] = useState<StoreState>(store);
  const [selectedId, setSelectedId] = useState<string>(
    store.bottles[0]?.id || ''
  );
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  if (!isOpen) return null;

  const currentList = catalogMode === 'bottles' ? draft.bottles : draft.boxes;
  const activeItem =
    currentList.find((item) => item.id === selectedId) || currentList[0];

  const handleUnlock = async (e: FormEvent) => {
    e.preventDefault();
    const entered = pinInput.trim();
    if (!entered) return;
    setVerifying(true);
    setPinError('');
    const ok = await verifyAdminPin(entered);
    setVerifying(false);
    if (ok) {
      setSessionPin(entered);
      setDraft(store);
      setSelectedId(store.bottles[0]?.id || store.boxes[0]?.id || '');
      setUnlocked(true);
      setPinInput('');
    } else {
      setPinError('Incorrect admin passcode. Try again.');
    }
  };

  const commitSave = async (nextState: StoreState, label = 'Changes saved') => {
    setDraft(nextState);
    const trimmedNewPin = newPinInput.trim();
    const result = await onSaveStore(
      nextState,
      sessionPin,
      trimmedNewPin || undefined
    );
    if (result.syncedToCloud && trimmedNewPin) {
      setSessionPin(trimmedNewPin);
      setNewPinInput('');
    }
    setSaveMessage(
      result.syncedToCloud
        ? `${label} (live on Cloudflare cloud)`
        : `${label} (${result.error || 'saved locally'})`
    );
    setTimeout(() => setSaveMessage(''), 3500);
  };

  const updateActiveItem = (updater: (item: ShowcaseItem) => ShowcaseItem) => {
    if (!activeItem) return;
    const listKey = catalogMode === 'bottles' ? 'bottles' : 'boxes';
    const nextList = draft[listKey].map((item) =>
      item.id === activeItem.id ? updater(item) : item
    );
    setDraft({ ...draft, [listKey]: nextList });
  };

  const handleAddItem = () => {
    const newItem = createEmptyItem(catalogMode);
    const listKey = catalogMode === 'bottles' ? 'bottles' : 'boxes';
    const nextState: StoreState = {
      ...draft,
      [listKey]: [newItem, ...draft[listKey]],
    };
    setDraft(nextState);
    setSelectedId(newItem.id);
  };

  const handleDeleteItem = (id: string) => {
    const listKey = catalogMode === 'bottles' ? 'bottles' : 'boxes';
    const remaining = draft[listKey].filter((item) => item.id !== id);
    const nextState = { ...draft, [listKey]: remaining };
    setDraft(nextState);
    if (selectedId === id) {
      setSelectedId(remaining[0]?.id || '');
    }
  };

  const handlePhotoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !files.length || !activeItem) return;
    setUploading(true);
    try {
      const uploadedUrls: string[] = [];
      for (const file of Array.from(files)) {
        const url = await uploadImageAsset(file, sessionPin);
        uploadedUrls.push(url);
      }
      if (uploadedUrls.length > 0) {
        const listKey = catalogMode === 'bottles' ? 'bottles' : 'boxes';
        const nextList = draft[listKey].map((item) => {
          if (item.id !== activeItem.id) return item;
          const nextGallery = [...uploadedUrls, ...item.gallery];
          return {
            ...item,
            image: uploadedUrls[0],
            gallery: nextGallery,
          };
        });
        const nextState: StoreState = { ...draft, [listKey]: nextList };
        await commitSave(nextState, 'Photo uploaded & published');
      }
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSettingsImageUpload = async (
    field: keyof SiteSettings,
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImageAsset(file, sessionPin);
      const nextState: StoreState = {
        ...draft,
        settings: {
          ...draft.settings,
          [field]: url,
        },
      };
      await commitSave(nextState, 'Photo uploaded & published');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'welmox-showcase-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as StoreState;
      if (parsed.bottles && parsed.boxes && parsed.settings) {
        await commitSave(parsed, 'Backup imported');
      }
    } catch {
      setSaveMessage('Invalid JSON backup file');
    }
    e.target.value = '';
  };

  if (!unlocked) {
    return (
      <div
        className={standalone ? 'admin-standalone-page' : 'admin-backdrop'}
        onClick={(e) => {
          if (!standalone && e.target === e.currentTarget && onClose) onClose();
        }}
      >
        <div className="admin-login-card">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 18,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Lock size={18} />
              <span className="mono-tag">[WELMOX PRIVATE ADMIN]</span>
            </div>
            {!standalone && onClose && (
              <button type="button" onClick={onClose} aria-label="Close">
                <X size={18} />
              </button>
            )}
          </div>

          <h2 style={{ margin: '0 0 8px', fontSize: 24, fontWeight: 500 }}>
            Admin Panel Access
          </h2>
          <p style={{ margin: '0 0 18px', fontSize: 13.5, color: 'var(--muted)' }}>
            Add perfume bottle &amp; box photos, edit specifications, MOQ, and
            update Kozhikode B2B contact details.
          </p>

          <form onSubmit={handleUnlock} style={{ display: 'grid', gap: 14 }}>
            <div className="form-field">
              <label htmlFor="admin-pin">Admin Passcode</label>
              <input
                id="admin-pin"
                type="password"
                autoComplete="off"
                placeholder="Enter passcode"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                required
                autoFocus
              />
            </div>

            {pinError && (
              <div style={{ color: '#c62828', fontSize: 12.5 }}>{pinError}</div>
            )}

            <button
              type="submit"
              disabled={verifying}
              className="bracket-btn is-primary"
              style={{ width: '100%', textAlign: 'center', marginTop: 4 }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <KeyRound size={15} />{' '}
                {verifying ? 'Verifying...' : 'Unlock Admin Panel'}
              </span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  const allPairedChoices =
    catalogMode === 'bottles' ? draft.boxes : draft.bottles;
  const categoryOptions =
    catalogMode === 'bottles'
      ? BOTTLE_CATEGORIES.filter((c) => c !== 'All')
      : BOX_CATEGORIES.filter((c) => c !== 'All');

  return (
    <div className={standalone ? 'admin-standalone-shell-wrap' : 'admin-backdrop'}>
      <div
        className={standalone ? 'admin-shell admin-shell-full' : 'admin-shell'}
        role="dialog"
        aria-modal={!standalone}
      >
        {/* Top Bar */}
        <header className="admin-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <img
              src={draft.settings.logoUrl}
              alt="Welmox"
              style={{ height: 34, mixBlendMode: 'multiply' }}
            />
            <div>
              <div className="mono-tag">[ADMIN CMS · SEPARATE ROUTE]</div>
              <strong style={{ fontSize: 15 }}>
                Welmox Showcase Manager
              </strong>
            </div>
          </div>

          <div className="admin-tabs">
            <button
              type="button"
              className={`filter-pill ${tab === 'catalog' ? 'is-active' : ''}`}
              onClick={() => setTab('catalog')}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Layers size={14} /> Bottles &amp; Boxes
              </span>
            </button>
            <button
              type="button"
              className={`filter-pill ${tab === 'business' ? 'is-active' : ''}`}
              onClick={() => setTab('business')}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Settings size={14} /> Contact, B2B &amp; Media
              </span>
            </button>
            <button
              type="button"
              className={`filter-pill ${tab === 'backup' ? 'is-active' : ''}`}
              onClick={() => setTab('backup')}
            >
              Backup / Reset
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {saveMessage && (
              <span className="admin-save-toast">
                <Check size={13} /> {saveMessage}
              </span>
            )}
            <button
              type="button"
              className="bracket-btn is-primary"
              onClick={() => commitSave(draft)}
            >
              Save &amp; Publish
            </button>
            {standalone ? (
              <a
                href="/"
                target="_blank"
                rel="noreferrer"
                className="spotlight-close-btn"
              >
                Open Main Site ↗
              </a>
            ) : (
              onClose && (
                <button
                  type="button"
                  className="spotlight-close-btn"
                  onClick={onClose}
                >
                  <X size={15} /> Close
                </button>
              )
            )}
          </div>
        </header>

        {/* Body */}
        {tab === 'catalog' && (
          <div className="admin-catalog-layout">
            {/* Left Sidebar */}
            <aside className="admin-sidebar">
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 6,
                  marginBottom: 12,
                }}
              >
                <button
                  type="button"
                  className={`filter-pill ${
                    catalogMode === 'bottles' ? 'is-active' : ''
                  }`}
                  onClick={() => {
                    setCatalogMode('bottles');
                    setSelectedId(draft.bottles[0]?.id || '');
                  }}
                >
                  Bottles ({draft.bottles.length})
                </button>
                <button
                  type="button"
                  className={`filter-pill ${
                    catalogMode === 'boxes' ? 'is-active' : ''
                  }`}
                  onClick={() => {
                    setCatalogMode('boxes');
                    setSelectedId(draft.boxes[0]?.id || '');
                  }}
                >
                  Boxes ({draft.boxes.length})
                </button>
              </div>

              <button
                type="button"
                className="bracket-btn is-primary"
                style={{
                  width: '100%',
                  textAlign: 'center',
                  marginBottom: 14,
                }}
                onClick={handleAddItem}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <Plus size={14} /> Add New{' '}
                  {catalogMode === 'bottles' ? 'Bottle' : 'Box'}
                </span>
              </button>

              <div className="admin-item-list">
                {currentList.map((item) => (
                  <div
                    key={item.id}
                    className={`admin-item-row ${
                      activeItem?.id === item.id ? 'is-selected' : ''
                    }`}
                  >
                    <button
                      type="button"
                      className="admin-item-select"
                      onClick={() => setSelectedId(item.id)}
                    >
                      <img src={item.image} alt={item.name} />
                      <div style={{ minWidth: 0, textAlign: 'left' }}>
                        <div className="admin-item-name">{item.name}</div>
                        <div className="mono-tag">
                          {item.shortSpec} · {item.moq}
                        </div>
                      </div>
                    </button>
                    <button
                      type="button"
                      className="admin-delete-btn"
                      title="Delete item"
                      onClick={() => handleDeleteItem(item.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </aside>

            {/* Right Editor Pane */}
            <div className="admin-editor">
              {!activeItem ? (
                <div style={{ padding: 32, color: 'var(--muted)' }}>
                  Select an item or click &ldquo;Add New&rdquo; to create one.
                </div>
              ) : (
                <div style={{ display: 'grid', gap: 22 }}>
                  {/* Photo Gallery Manager */}
                  <div className="admin-card">
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                        flexWrap: 'wrap',
                        marginBottom: 14,
                      }}
                    >
                      <div>
                        <div className="mono-tag">[Photos &amp; Gallery]</div>
                        <h3 style={{ margin: '2px 0 0', fontSize: 17 }}>
                          Upload or Manage Product Images
                        </h3>
                      </div>

                      <label className="bracket-btn is-primary" style={{ cursor: 'pointer' }}>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 6,
                          }}
                        >
                          <ImagePlus size={15} />
                          {uploading ? 'Uploading...' : 'Upload Photos'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          hidden
                          onChange={handlePhotoUpload}
                        />
                      </label>
                    </div>

                    <div className="admin-gallery-grid">
                      {activeItem.gallery.map((imgUrl, idx) => {
                        const isCover = activeItem.image === imgUrl;
                        return (
                          <div
                            key={imgUrl + idx}
                            className={`admin-gallery-tile ${
                              isCover ? 'is-cover' : ''
                            }`}
                          >
                            <img src={imgUrl} alt={`Gallery ${idx + 1}`} />
                            <div className="admin-gallery-actions">
                              <button
                                type="button"
                                title="Set as main cover image"
                                onClick={() =>
                                  updateActiveItem((it) => ({
                                    ...it,
                                    image: imgUrl,
                                  }))
                                }
                              >
                                <Star
                                  size={13}
                                  fill={isCover ? '#131313' : 'none'}
                                />
                                {isCover ? 'Main' : 'Set Main'}
                              </button>
                              {activeItem.gallery.length > 1 && (
                                <button
                                  type="button"
                                  title="Remove image"
                                  onClick={() =>
                                    updateActiveItem((it) => {
                                      const nextG = it.gallery.filter(
                                        (_, i) => i !== idx
                                      );
                                      return {
                                        ...it,
                                        gallery: nextG,
                                        image:
                                          it.image === imgUrl
                                            ? nextG[0]
                                            : it.image,
                                      };
                                    })
                                  }
                                >
                                  <Trash2 size={13} />
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        gap: 8,
                        marginTop: 12,
                      }}
                    >
                      <input
                        type="text"
                        placeholder="Or paste an image URL (e.g. https://... or /images/...)"
                        value={imageUrlInput}
                        onChange={(e) => setImageUrlInput(e.target.value)}
                        style={{
                          flex: 1,
                          padding: '9px 12px',
                          borderRadius: 8,
                          border: '1px solid #dcdcdc',
                          fontSize: 13,
                        }}
                      />
                      <button
                        type="button"
                        className="quick-flip-btn"
                        onClick={() => {
                          if (!imageUrlInput.trim()) return;
                          const url = imageUrlInput.trim();
                          updateActiveItem((it) => ({
                            ...it,
                            image: it.image || url,
                            gallery: [...it.gallery, url],
                          }));
                          setImageUrlInput('');
                        }}
                      >
                        Add URL
                      </button>
                    </div>
                  </div>

                  {/* Basic Details & MOQ */}
                  <div className="admin-card">
                    <div className="mono-tag" style={{ marginBottom: 12 }}>
                      [Product Details &amp; Bulk MOQ]
                    </div>
                    <div className="admin-form-grid">
                      <div className="form-field">
                        <label>Product Name</label>
                        <input
                          type="text"
                          value={activeItem.name}
                          onChange={(e) =>
                            updateActiveItem((it) => ({
                              ...it,
                              name: e.target.value,
                            }))
                          }
                        />
                      </div>

                      <div className="form-field">
                        <label>Subtitle / Material Summary</label>
                        <input
                          type="text"
                          value={activeItem.subtitle}
                          onChange={(e) =>
                            updateActiveItem((it) => ({
                              ...it,
                              subtitle: e.target.value,
                            }))
                          }
                        />
                      </div>

                      <div className="form-field">
                        <label>Short Spec Tag (e.g. 100 ml / Magnetic Rigid)</label>
                        <input
                          type="text"
                          value={activeItem.shortSpec}
                          onChange={(e) =>
                            updateActiveItem((it) => ({
                              ...it,
                              shortSpec: e.target.value,
                            }))
                          }
                        />
                      </div>

                      <div className="form-field">
                        <label>Bulk MOQ Label</label>
                        <input
                          type="text"
                          value={activeItem.moq}
                          onChange={(e) =>
                            updateActiveItem((it) => ({
                              ...it,
                              moq: e.target.value,
                            }))
                          }
                        />
                      </div>

                      <div className="form-field">
                        <label>Category</label>
                        <select
                          value={activeItem.category}
                          onChange={(e) =>
                            updateActiveItem((it) => ({
                              ...it,
                              category: e.target.value,
                            }))
                          }
                        >
                          {categoryOptions.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="form-field">
                        <label>Collection Name</label>
                        <input
                          type="text"
                          value={activeItem.collection}
                          onChange={(e) =>
                            updateActiveItem((it) => ({
                              ...it,
                              collection: e.target.value,
                            }))
                          }
                        />
                      </div>

                      <div className="form-field">
                        <label>
                          Paired {catalogMode === 'bottles' ? 'Box' : 'Bottle'}
                        </label>
                        <select
                          value={activeItem.pairedId || ''}
                          onChange={(e) =>
                            updateActiveItem((it) => ({
                              ...it,
                              pairedId: e.target.value || undefined,
                            }))
                          }
                        >
                          <option value="">None</option>
                          {allPairedChoices.map((choice) => (
                            <option key={choice.id} value={choice.id}>
                              {choice.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="form-field" style={{ marginTop: 14 }}>
                      <label>Full Editorial Description</label>
                      <textarea
                        rows={3}
                        value={activeItem.description}
                        onChange={(e) =>
                          updateActiveItem((it) => ({
                            ...it,
                            description: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>

                  {/* Technical Specs */}
                  <div className="admin-card">
                    <div className="mono-tag" style={{ marginBottom: 12 }}>
                      [Technical Specifications]
                    </div>
                    <div style={{ display: 'grid', gap: 12 }}>
                      <div className="form-field">
                        <label>Primary Construction</label>
                        <input
                          type="text"
                          value={activeItem.specs.primary}
                          onChange={(e) =>
                            updateActiveItem((it) => ({
                              ...it,
                              specs: { ...it.specs, primary: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="form-field">
                        <label>Closure / Cap</label>
                        <input
                          type="text"
                          value={activeItem.specs.closure}
                          onChange={(e) =>
                            updateActiveItem((it) => ({
                              ...it,
                              specs: { ...it.specs, closure: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="form-field">
                        <label>Finish &amp; Branding Zone</label>
                        <input
                          type="text"
                          value={activeItem.specs.finish}
                          onChange={(e) =>
                            updateActiveItem((it) => ({
                              ...it,
                              specs: { ...it.specs, finish: e.target.value },
                            }))
                          }
                        />
                      </div>
                    </div>

                    <div
                      className="mono-tag"
                      style={{ marginTop: 18, marginBottom: 10 }}
                    >
                      [6 Spec Badges]
                    </div>
                    <div className="admin-badges-edit">
                      {activeItem.badges.map((b, idx) => (
                        <div
                          key={idx}
                          style={{
                            padding: 10,
                            borderRadius: 10,
                            background: 'var(--surface)',
                            display: 'grid',
                            gap: 6,
                          }}
                        >
                          <input
                            type="text"
                            value={b.label}
                            placeholder="Label"
                            onChange={(e) =>
                              updateActiveItem((it) => {
                                const nextB = [...it.badges];
                                nextB[idx] = { ...b, label: e.target.value };
                                return { ...it, badges: nextB };
                              })
                            }
                            style={{
                              fontSize: 11,
                              padding: '5px 8px',
                              borderRadius: 6,
                              border: '1px solid #ddd',
                            }}
                          />
                          <input
                            type="text"
                            value={b.value}
                            placeholder="Value"
                            onChange={(e) =>
                              updateActiveItem((it) => {
                                const nextB = [...it.badges];
                                nextB[idx] = { ...b, value: e.target.value };
                                return { ...it, badges: nextB };
                              })
                            }
                            style={{
                              fontSize: 12,
                              fontWeight: 600,
                              padding: '5px 8px',
                              borderRadius: 6,
                              border: '1px solid #ddd',
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'business' && (
          <div className="admin-business-pane">
            <div className="admin-card">
              <div className="mono-tag" style={{ marginBottom: 12 }}>
                [Contact, Location &amp; B2B Wholesale Notice]
              </div>
              <div className="admin-form-grid">
                <div className="form-field">
                  <label>Company Name</label>
                  <input
                    type="text"
                    value={draft.settings.companyName}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        settings: {
                          ...draft.settings,
                          companyName: e.target.value,
                        },
                      })
                    }
                  />
                </div>
                <div className="form-field">
                  <label>Phone Display</label>
                  <input
                    type="text"
                    value={draft.settings.phone}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        settings: { ...draft.settings, phone: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="form-field">
                  <label>WhatsApp Digits (e.g. 919048773131)</label>
                  <input
                    type="text"
                    value={draft.settings.whatsapp}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        settings: {
                          ...draft.settings,
                          whatsapp: e.target.value,
                        },
                      })
                    }
                  />
                </div>
                <div className="form-field">
                  <label>Email</label>
                  <input
                    type="text"
                    value={draft.settings.email}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        settings: { ...draft.settings, email: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div className="form-field" style={{ marginTop: 14 }}>
                <label>Office / Warehouse Address</label>
                <input
                  type="text"
                  value={draft.settings.address}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      settings: { ...draft.settings, address: e.target.value },
                    })
                  }
                />
              </div>

              <div className="form-field" style={{ marginTop: 14 }}>
                <label>B2B Bulk Order Badge</label>
                <input
                  type="text"
                  value={draft.settings.b2bBadge}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      settings: { ...draft.settings, b2bBadge: e.target.value },
                    })
                  }
                />
              </div>

              <div className="form-field" style={{ marginTop: 14 }}>
                <label>B2B Bulk Business Statement</label>
                <textarea
                  rows={2}
                  value={draft.settings.b2bBannerText}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      settings: {
                        ...draft.settings,
                        b2bBannerText: e.target.value,
                      },
                    })
                  }
                />
              </div>
            </div>

            <div className="admin-card">
              <div className="mono-tag" style={{ marginBottom: 12 }}>
                [Brand Logo &amp; Editorial Hero Photos]
              </div>
              <div className="admin-media-grid">
                {(
                  [
                    ['logoUrl', 'Brand Logo'],
                    ['heroLeftImage', 'Hero Left Banner'],
                    ['heroRightBottleImage', 'Hero Right (Bottles Mode)'],
                    ['heroRightBoxImage', 'Hero Right (Boxes Mode)'],
                  ] as [keyof SiteSettings, string][]
                ).map(([field, label]) => (
                  <div key={field} className="admin-media-slot">
                    <div className="mono-tag">{label}</div>
                    <img
                      src={draft.settings[field]}
                      alt={label}
                      style={{
                        height: 110,
                        width: '100%',
                        objectFit: 'contain',
                        background: '#fff',
                        borderRadius: 8,
                        border: '1px solid var(--line)',
                        padding: 6,
                      }}
                    />
                    <label
                      className="quick-flip-btn"
                      style={{ justifyContent: 'center', cursor: 'pointer' }}
                    >
                      <Upload size={13} /> Replace Photo
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) => handleSettingsImageUpload(field, e)}
                      />
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="admin-card">
              <div className="mono-tag" style={{ marginBottom: 12 }}>
                [About Copy &amp; Admin Security]
              </div>
              <div style={{ display: 'grid', gap: 12 }}>
                <div className="form-field">
                  <label>About Heading</label>
                  <input
                    type="text"
                    value={draft.settings.aboutTitle}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        settings: {
                          ...draft.settings,
                          aboutTitle: e.target.value,
                        },
                      })
                    }
                  />
                </div>
                <div className="form-field">
                  <label>About Description</label>
                  <textarea
                    rows={3}
                    value={draft.settings.aboutDescription}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        settings: {
                          ...draft.settings,
                          aboutDescription: e.target.value,
                        },
                      })
                    }
                  />
                </div>
                <div className="form-field" style={{ maxWidth: 320 }}>
                  <label>Change Admin Passcode (optional)</label>
                  <input
                    type="password"
                    autoComplete="new-password"
                    placeholder="Leave blank to keep current passcode"
                    value={newPinInput}
                    onChange={(e) => setNewPinInput(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'backup' && (
          <div className="admin-business-pane">
            <div className="admin-card">
              <div className="mono-tag" style={{ marginBottom: 10 }}>
                [Backup &amp; Restore]
              </div>
              <h3 style={{ margin: '0 0 8px' }}>Export, Import, or Reset</h3>
              <p style={{ margin: '0 0 18px', fontSize: 13.5, color: 'var(--muted)' }}>
                Download a complete JSON snapshot of your bottles, boxes, photo
                paths, and Kozhikode contact info, or restore factory defaults.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <button
                  type="button"
                  className="bracket-btn is-primary"
                  onClick={handleExportJson}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Download size={14} /> Export Catalog JSON
                  </span>
                </button>

                <label className="quick-flip-btn" style={{ cursor: 'pointer' }}>
                  <Upload size={14} /> Import JSON Backup
                  <input
                    type="file"
                    accept="application/json"
                    hidden
                    onChange={handleImportJson}
                  />
                </label>

                <button
                  type="button"
                  className="quick-flip-btn"
                  onClick={() => commitSave(DEFAULT_STORE, 'Reset to default catalog')}
                >
                  <RotateCcw size={14} /> Reset to Defaults
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
