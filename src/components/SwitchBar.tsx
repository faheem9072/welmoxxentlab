import { ArrowLeftRight, FlaskConical, Package } from 'lucide-react';
import { ShowcaseMode } from '../data/catalog';

interface SwitchBarProps {
  mode: ShowcaseMode;
  onChangeMode: (next: ShowcaseMode) => void;
  bottleCount: number;
  boxCount: number;
  compact?: boolean;
}

export function SwitchBar({
  mode,
  onChangeMode,
  bottleCount,
  boxCount,
  compact = false,
}: SwitchBarProps) {
  const handleToggle = () => {
    onChangeMode(mode === 'bottles' ? 'boxes' : 'bottles');
  };

  return (
    <div className={compact ? 'switch-pill-group' : 'switch-pill-group'}>
      <div
        className="mode-switch"
        data-mode={mode}
        role="tablist"
        aria-label="Showcase category switch between Perfume Bottles and Perfume Boxes"
      >
        <div className="mode-switch-thumb" aria-hidden="true" />
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'bottles'}
          className={`mode-switch-btn ${mode === 'bottles' ? 'is-active' : ''}`}
          onClick={() => onChangeMode('bottles')}
        >
          <FlaskConical size={15} strokeWidth={1.8} />
          <span>Perfume Bottles</span>
          <span className="mode-switch-count">
            {String(bottleCount).padStart(2, '0')}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mode === 'boxes'}
          className={`mode-switch-btn ${mode === 'boxes' ? 'is-active' : ''}`}
          onClick={() => onChangeMode('boxes')}
        >
          <Package size={15} strokeWidth={1.8} />
          <span>Perfume Boxes</span>
          <span className="mode-switch-count">
            {String(boxCount).padStart(2, '0')}
          </span>
        </button>
      </div>

      {!compact && (
        <button
          type="button"
          className="quick-flip-btn"
          onClick={handleToggle}
          title="Switch between Bottles and Boxes"
        >
          <ArrowLeftRight size={14} />
          <span>
            Switch to {mode === 'bottles' ? 'Boxes' : 'Bottles'}
          </span>
        </button>
      )}
    </div>
  );
}
