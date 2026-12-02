import fluxerSymbol from '../assets/fluxer-symbol-color.svg';

/**
 * The FluxerUI mark: a rounded tile with an abstract chat UI (a sidebar and
 * two messages, each an avatar dot and a text bar). Deliberately distinct
 * from Fluxer's own logo.
 */
export function FluxerUILogo({ size = 28, title = 'FluxerUI' }: { size?: number; title?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={title}>
      <defs>
        <linearGradient id="fxui-logo-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5b55f0" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#fxui-logo-bg)" />
      <rect x="11" y="13" width="8" height="38" rx="4" fill="#fff" opacity="0.95" />
      <circle cx="30" cy="23" r="5" fill="#fff" />
      <rect x="38" y="19.5" width="16" height="7" rx="3.5" fill="#fff" opacity="0.9" />
      <circle cx="30" cy="41" r="5" fill="#fff" opacity="0.85" />
      <rect x="38" y="37.5" width="11" height="7" rx="3.5" fill="#fff" opacity="0.65" />
    </svg>
  );
}

/** Fluxer's official symbol (from fluxer.com/press), used only when referring to Fluxer. */
export function FluxerSymbol({ size = 18 }: { size?: number }) {
  return <img src={fluxerSymbol} width={size} height={size} alt="Fluxer" style={{ display: 'block' }} />;
}

export const TRADEMARK_NOTE = 'Fluxer and the Fluxer logo are trademarks of Fluxer Platform AB.';
