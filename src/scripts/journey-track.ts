// Scroll → track mapping for the About page's F1 journey (components/Journey.astro).
// Progress 0–1 is split into one equal segment per stop. In each segment the car first drives
// from the previous stop to this one, then holds there (the last `hold` share) while its card shows.
// Stop i sits at t = (i + 1) / count, so the finish is the end of the path.

export type TrackState = { t: number; stop: number; atStop: boolean };

export function trackState(progress: number, stopCount: number, hold = 0.5): TrackState {
  const p = Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0;
  if (p === 0) return { t: 0, stop: -1, atStop: false };

  const seg = Math.min(stopCount - 1, Math.floor(p * stopCount));
  const local = p * stopCount - seg; // 0–1 inside this segment
  const drive = 1 - hold;
  const from = seg / stopCount;
  const to = (seg + 1) / stopCount;

  if (local >= drive || p === 1) return { t: to, stop: seg, atStop: true };
  const k = local / drive;
  const ease = k * k * (3 - 2 * k); // smoothstep: the car eases out of one pit and into the next
  return { t: from + (to - from) * ease, stop: seg - 1, atStop: false };
}

// Prev/next buttons step from the last stop passed (trackState's `stop`), not only when parked,
// so a press mid-drive still moves forward. Next from the finish laps back to the first stop.
export function stepTarget(last: number, dir: 1 | -1, stopCount: number): number {
  if (dir === 1) return last >= stopCount - 1 ? 0 : Math.max(0, last + 1);
  return Math.max(0, last - 1);
}
