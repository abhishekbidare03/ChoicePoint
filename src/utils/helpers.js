import { NIGHT_START, NIGHT_END } from './constants';

/** Returns a greeting based on time of day. */
export function getGreeting() {
  const h = new Date().getHours();
  if (h < 5) return 'Late night session.';
  if (h < 12) return 'Good morning.';
  if (h < 17) return 'Good afternoon.';
  if (h < 21) return 'Good evening.';
  return 'Evening session.';
}

/** Checks if current time is in the "friction timer" window. */
export function isLateNight() {
  const h = new Date().getHours();
  return h >= NIGHT_START || h < NIGHT_END;
}

/** Converts seconds to "M:SS" display. */
export function formatTimer(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

/** Returns a color class based on score. */
export function scoreColor(score) {
  if (score >= 80) return 'text-emerald-400';
  if (score >= 60) return 'text-amber-400';
  return 'text-rose-400';
}

/** Returns SVG stroke color based on score. */
export function scoreStroke(score) {
  if (score >= 80) return '#10b981';
  if (score >= 60) return '#f59e0b';
  return '#f43f5e';
}

/** Converts a canvas element to a Blob. */
export function canvasToBlob(canvas) {
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.8));
}
