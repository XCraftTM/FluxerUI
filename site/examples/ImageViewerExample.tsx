import { useState } from 'react';
import { ImageViewer, Stack } from '@xcrafttm/fluxer-ui';

const svg = (color: string, label: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500'><rect width='800' height='500' fill='${color}'/><text x='400' y='270' font-family='sans-serif' font-size='64' font-weight='700' fill='white' text-anchor='middle'>${label}</text></svg>`,
  )}`;

const images = [
  { src: svg('#4641d9', 'One'), filename: 'one.svg' },
  { src: svg('#e5487a', 'Two'), filename: 'two.svg' },
  { src: svg('#16a34a', 'Three'), filename: 'three.svg' },
];

export default function ImageViewerExample() {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <Stack direction="row" gap={3} wrap>
        {images.map((image, i) => (
          <img
            key={image.filename}
            src={image.src}
            alt={image.filename}
            onClick={() => setIndex(i)}
            style={{ width: 160, borderRadius: 8, cursor: 'zoom-in' }}
          />
        ))}
      </Stack>
      {/* Click to zoom, scroll or pinch to zoom, drag to pan, ←/→ to browse */}
      <ImageViewer open={index !== null} images={images} index={index ?? 0} onIndexChange={setIndex} onClose={() => setIndex(null)} />
    </>
  );
}
