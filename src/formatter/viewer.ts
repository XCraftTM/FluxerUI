import { createContext, useContext, type MouseEvent } from 'react';

/** Opens the message's image viewer at the given media URL. Null outside a FluxerMessage. */
export const MediaViewerContext = createContext<((src: string) => void) | null>(null);

/**
 * Click handler for media: a plain left click opens the viewer; middle-click
 * or Ctrl/Cmd-click keeps the browser's normal "open in new tab".
 */
export function useOpenMedia(src: string | undefined) {
  const open = useContext(MediaViewerContext);
  return (event: MouseEvent) => {
    if (!open || !src || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    open(src);
  };
}
