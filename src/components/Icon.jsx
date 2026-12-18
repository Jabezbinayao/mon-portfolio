import { icons, resolveIconKey } from '../data/icons';

export default function Icon({
  name,
  size = 32,
  alt = '',
  className = '',
  lazy = true,
}) {
  const key = resolveIconKey(name);
  const entry = key ? icons[key] : null;

  if (!entry) return null;

  const src = size <= 64 ? entry.sm : entry.lg;
  const isDecorative = alt === '';

  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      loading={lazy ? 'lazy' : 'eager'}
      decoding="async"
      aria-hidden={isDecorative ? 'true' : undefined}
      style={{ width: size, height: size }}
      className={`inline-block shrink-0 object-contain select-none ${className}`}
    />
  );
}
