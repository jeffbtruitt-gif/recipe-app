import { ink55, surfaceSunken } from './tokens';

/** A photo stored as a path under public/ (e.g. "recipe-photos/x.jpg") is
 *  resolved against the app's base URL; full URLs are used as-is. */
function resolve(src: string): string {
  return /^https?:\/\//.test(src) ? src : `${import.meta.env.BASE_URL}${src.replace(/^\//, '')}`;
}

/** Horizontal strip of extra photos (recipe_recipes.photos). Tap to open full size. */
export default function RecipePhotos({
  photos,
  title,
  padding,
  size,
}: {
  photos: string[];
  title: string;
  padding: string;
  size: number;
}) {
  return (
    <div style={{ padding }}>
      <h2
        style={{
          fontWeight: 600,
          fontSize: 12,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          margin: '0 0 14px',
          color: ink55,
        }}
      >
        Photos
      </h2>
      <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 4 }}>
        {photos.map((p, i) => {
          const url = resolve(p);
          return (
            <a key={p} href={url} target="_blank" rel="noreferrer" style={{ flex: '0 0 auto' }}>
              <img
                src={url}
                alt={`${title} photo ${i + 1}`}
                loading="lazy"
                style={{
                  display: 'block',
                  width: size,
                  height: Math.round(size * 4 / 3),
                  objectFit: 'cover',
                  borderRadius: 10,
                  background: surfaceSunken,
                }}
              />
            </a>
          );
        })}
      </div>
    </div>
  );
}
