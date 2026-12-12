import { useRef, useState, type CSSProperties } from 'react';

/** A photo stored as a path under public/ (e.g. "recipe-photos/x.jpg") is
 *  resolved against the app's base URL; full URLs are used as-is. */
export function resolvePhoto(src: string): string {
  return /^https?:\/\//.test(src) ? src : `${import.meta.env.BASE_URL}${src.replace(/^\//, '')}`;
}

/** Hero image area: the main photo (image_url) followed by any extra photos
 *  (recipe_recipes.photos). Swipe on a phone; arrows on desktop; dots + a
 *  "1 / 3" counter show where you are. A single photo renders as before. */
export default function HeroGallery({ main, photos, minHeight }: { main: string | null; photos: string[]; minHeight?: number }) {
  const images = [...(main ? [main] : []), ...photos.map(resolvePhoto)];
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  if (images.length === 0) return null;

  const imgStyle: CSSProperties = { width: '100%', height: '100%', minHeight, objectFit: 'cover', display: 'block' };
  if (images.length === 1) return <img src={images[0]} alt="" style={imgStyle} />;

  const go = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const next = (i + images.length) % images.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
  };
  const onScroll = () => {
    const el = trackRef.current;
    if (el && el.clientWidth) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  const arrow = (side: 'left' | 'right'): CSSProperties => ({
    position: 'absolute',
    top: '50%',
    [side]: 10,
    transform: 'translateY(-50%)',
    width: 34,
    height: 34,
    borderRadius: 17,
    border: 'none',
    background: 'rgba(255,255,255,0.9)',
    color: '#14161A',
    fontSize: 18,
    lineHeight: '34px',
    cursor: 'pointer',
    boxShadow: '0 2px 8px rgba(0,0,0,0.18)',
  });

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div
        ref={trackRef}
        onScroll={onScroll}
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          scrollbarWidth: 'none',
        }}
      >
        {images.map((src, i) => (
          <img
            key={src + i}
            src={src}
            alt=""
            loading={i === 0 ? 'eager' : 'lazy'}
            style={{ ...imgStyle, flex: '0 0 100%', scrollSnapAlign: 'start' }}
          />
        ))}
      </div>
      <button type="button" aria-label="Previous photo" onClick={() => go(index - 1)} style={arrow('left')}>
        ‹
      </button>
      <button type="button" aria-label="Next photo" onClick={() => go(index + 1)} style={arrow('right')}>
        ›
      </button>
      <div
        style={{
          position: 'absolute',
          top: 12,
          right: 12,
          fontSize: 12,
          fontWeight: 600,
          color: '#fff',
          background: 'rgba(20,22,26,0.6)',
          padding: '3px 9px',
          borderRadius: 10,
        }}
      >
        {index + 1} / {images.length}
      </div>
      <div style={{ position: 'absolute', top: 18, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 6, pointerEvents: 'none' }}>
        {images.map((_, i) => (
          <span
            key={i}
            style={{
              width: 7,
              height: 7,
              borderRadius: 4,
              background: i === index ? '#fff' : 'rgba(255,255,255,0.5)',
              boxShadow: '0 0 2px rgba(0,0,0,0.4)',
            }}
          />
        ))}
      </div>
    </div>
  );
}
