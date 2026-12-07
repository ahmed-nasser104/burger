// Central image helpers + graceful fallback for any broken image URL.
export const FALLBACK_IMG =
  'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=80';

export const VIDEO_POSTER =
  'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=1600&q=80';

export function onImageError(event) {
  if (event.currentTarget.src !== FALLBACK_IMG) {
    event.currentTarget.src = FALLBACK_IMG;
  }
}
