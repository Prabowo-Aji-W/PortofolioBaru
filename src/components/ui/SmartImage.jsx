import { useEffect, useState } from 'react';
import { assetUrl } from '../../utils/links';

/**
 * Shows an image from /public, or the given fallback when the path is
 * empty or the file cannot be loaded. Never renders a broken image icon.
 */
export default function SmartImage({ src, alt, fallback, className = '', ...rest }) {
  const url = assetUrl(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [url]);

  if (!url || failed) return fallback ?? null;

  return (
    <img
      src={url}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
