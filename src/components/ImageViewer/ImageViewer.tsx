import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { useThemePortal } from '../../hooks/useThemePortal';
import { ChevronRightIcon, CloseIcon, DownloadIcon, ExternalLinkIcon } from '../../icons/Icon';
import { useTheme } from '../../theme/ThemeProvider';
import { cx } from '../../utils/cx';
import './ImageViewer.css';

export interface ViewerImage {
  src: string;
  alt?: string;
  /** Shown in the bottom bar and used as the download name. */
  filename?: string;
  /** Link for "Open original" (defaults to src). */
  originalUrl?: string;
  /** Render a <video> instead of an <img>. */
  video?: boolean;
}

export interface ImageViewerProps {
  open: boolean;
  images: ViewerImage[];
  index: number;
  onIndexChange?: (index: number) => void;
  onClose: () => void;
  /** Largest zoom factor. Defaults to 8. */
  maxZoom?: number;
}

interface View {
  scale: number;
  x: number;
  y: number;
}

const RESET: View = { scale: 1, x: 0, y: 0 };
const CLICK_ZOOM = 2.5;
/** Small images are enlarged to fill the stage, but not beyond this factor. */
const MAX_UPSCALE = 4;

/**
 * Media viewer that fills most of the screen. Click to zoom into a point,
 * scroll or pinch to zoom, drag to pan, ←/→ to browse, Escape to close.
 */
export function ImageViewer({ open, images, index, onIndexChange, onClose, maxZoom = 8 }: ImageViewerProps) {
  const theme = useTheme();
  const portal = useThemePortal(open, theme);
  const [view, setView] = useState<View>(RESET);
  const [animate, setAnimate] = useState(true);
  const [natural, setNatural] = useState<{ w: number; h: number } | null>(null);
  const [stage, setStage] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef({ moved: 0, pinchDistance: 0, backdrop: false });
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const count = images.length;
  const current = images[Math.min(Math.max(index, 0), count - 1)];

  // Size the image to fill the stage (keeping its aspect ratio).
  const fit = (() => {
    if (!natural || !stage.w || !stage.h) return null;
    const margin = stage.w < 640 ? 8 : 24;
    const availW = Math.max(50, stage.w - margin * 2);
    const availH = Math.max(50, stage.h - margin * 2);
    const factor = Math.min(availW / natural.w, availH / natural.h, MAX_UPSCALE);
    return { w: Math.round(natural.w * factor), h: Math.round(natural.h * factor) };
  })();

  const clamp = useCallback(
    (next: View): View => {
      const scale = Math.min(maxZoom, Math.max(1, next.scale));
      if (!fit || scale === 1) return { scale, x: 0, y: 0 };
      const maxX = Math.max(0, (fit.w * scale - stage.w) / 2);
      const maxY = Math.max(0, (fit.h * scale - stage.h) / 2);
      return { scale, x: Math.min(maxX, Math.max(-maxX, next.x)), y: Math.min(maxY, Math.max(-maxY, next.y)) };
    },
    [fit, stage.w, stage.h, maxZoom],
  );

  /** Zoom to `scale` keeping the stage point (px, py) under the cursor. */
  const zoomAt = useCallback(
    (scale: number, clientX: number, clientY: number, base: View) => {
      const rect = stageRef.current?.getBoundingClientRect();
      if (!rect) return base;
      const px = clientX - rect.left - rect.width / 2;
      const py = clientY - rect.top - rect.height / 2;
      const target = Math.min(maxZoom, Math.max(1, scale));
      const ratio = target / base.scale;
      return clamp({ scale: target, x: px - (px - base.x) * ratio, y: py - (py - base.y) * ratio });
    },
    [clamp, maxZoom],
  );

  const go = (step: number) => {
    if (count < 2) return;
    onIndexChange?.((index + step + count) % count);
  };
  const goRef = useRef(go);
  goRef.current = go;

  useEffect(() => {
    if (!open || !portal) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseRef.current();
      else if (event.key === 'ArrowRight') goRef.current(1);
      else if (event.key === 'ArrowLeft') goRef.current(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [open, portal]);

  useEffect(() => {
    setView(RESET);
    setNatural(null);
  }, [index, open]);

  // Track the stage size.
  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => setStage({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [portal, open]);

  // Wheel zoom needs a non-passive listener so the page doesn't scroll.
  useEffect(() => {
    const el = stageRef.current;
    if (!el || current?.video) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      setAnimate(false);
      setView((v) => zoomAt(v.scale * Math.exp(-event.deltaY * 0.0018), event.clientX, event.clientY, v));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [zoomAt, current?.video, portal]);

  if (!open || !portal || !current) return null;

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    // A press on the empty area around the image closes the viewer on release.
    gesture.current.backdrop = event.target === event.currentTarget;
    if (current.video || gesture.current.backdrop) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    gesture.current.moved = 0;
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      gesture.current.pinchDistance = Math.hypot(a.x - b.x, a.y - b.y);
    }
    setAnimate(false);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const previous = pointers.current.get(event.pointerId);
    if (!previous) return;
    const next = { x: event.clientX, y: event.clientY };
    pointers.current.set(event.pointerId, next);
    gesture.current.moved += Math.hypot(next.x - previous.x, next.y - previous.y);

    if (pointers.current.size >= 2) {
      // Pinch: zoom around the midpoint of the two fingers.
      const [a, b] = [...pointers.current.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      const ratio = gesture.current.pinchDistance ? distance / gesture.current.pinchDistance : 1;
      gesture.current.pinchDistance = distance;
      setView((v) => zoomAt(v.scale * ratio, (a.x + b.x) / 2, (a.y + b.y) / 2, v));
    } else {
      setView((v) => (v.scale > 1 ? clamp({ ...v, x: v.x + next.x - previous.x, y: v.y + next.y - previous.y }) : v));
    }
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (gesture.current.backdrop) {
      gesture.current.backdrop = false;
      if (event.target === event.currentTarget) onClose();
      return;
    }
    const wasTap = pointers.current.size === 1 && gesture.current.moved < 6;
    pointers.current.delete(event.pointerId);
    if (pointers.current.size === 0) setAnimate(true);
    if (!wasTap) return;
    // A click or tap toggles between fitted and zoomed in on that point.
    setView((v) => (v.scale > 1 ? RESET : zoomAt(CLICK_ZOOM, event.clientX, event.clientY, v)));
  };

  const name = current.filename ?? current.alt ?? current.src.split('/').pop()?.split('?')[0] ?? 'image';
  const original = current.originalUrl ?? current.src;
  const zoomed = view.scale > 1;

  return createPortal(
    <div className="fx-viewer" role="dialog" aria-modal="true" aria-label={`Image viewer: ${name}`}>
      <button ref={closeRef} type="button" className="fx-viewer__close fx-focusable" aria-label="Close" onClick={onClose}>
        <CloseIcon size={22} />
      </button>
      {count > 1 ? (
        <>
          <button type="button" className="fx-viewer__nav fx-viewer__nav--prev fx-focusable" aria-label="Previous image" onClick={() => go(-1)}>
            <ChevronRightIcon size={28} />
          </button>
          <button type="button" className="fx-viewer__nav fx-viewer__nav--next fx-focusable" aria-label="Next image" onClick={() => go(1)}>
            <ChevronRightIcon size={28} />
          </button>
        </>
      ) : null}
      <div
        ref={stageRef}
        className={cx('fx-viewer__stage', zoomed && 'fx-viewer__stage--zoomed')}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {current.video ? (
          <video key={current.src} className="fx-viewer__media fx-viewer__media--video" src={current.src} controls autoPlay />
        ) : (
          <img
            key={current.src}
            className={cx('fx-viewer__media', animate && 'fx-viewer__media--animate', !fit && 'fx-viewer__media--measuring')}
            src={current.src}
            alt={current.alt ?? name}
            draggable={false}
            onLoad={(event) => setNatural({ w: event.currentTarget.naturalWidth || 800, h: event.currentTarget.naturalHeight || 600 })}
            style={{
              width: fit?.w,
              height: fit?.h,
              transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
            }}
          />
        )}
      </div>
      <div className="fx-viewer__bar">
        <span className="fx-viewer__name" title={name}>
          {name}
        </span>
        {count > 1 ? (
          <span className="fx-viewer__count">
            {index + 1} / {count}
          </span>
        ) : null}
        {zoomed ? <span className="fx-viewer__count">{Math.round(view.scale * 100)}%</span> : null}
        <span className="fx-viewer__spacer" />
        <a className="fx-viewer__link" href={original} target="_blank" rel="noreferrer noopener">
          <ExternalLinkIcon size={16} /> Open original
        </a>
        <a className="fx-viewer__link" href={original} download={name}>
          <DownloadIcon size={16} /> Download
        </a>
      </div>
    </div>,
    portal,
  );
}
