// Run: node --test 'src/scripts/*.test.ts'
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { trackState, stepTarget } from './journey-track.ts';
import { stops } from '../data/journey.ts';
import { site } from '../data/site.ts';

test('starts before the first stop', () => {
  assert.deepEqual(trackState(0, 6), { t: 0, stop: -1, atStop: false });
});

test('ends parked at the finish', () => {
  const s = trackState(1, 6);
  assert.equal(s.t, 1);
  assert.equal(s.stop, 5);
  assert.equal(s.atStop, true);
});

test('clamps overscroll at both ends', () => {
  assert.deepEqual(trackState(-0.2, 6), trackState(0, 6));
  assert.deepEqual(trackState(1.3, 6), trackState(1, 6));
});

test('treats NaN as the start', () => {
  assert.deepEqual(trackState(NaN, 6), trackState(0, 6));
});

test('holds at a stop in the second half of its segment', () => {
  const s = trackState((2 + 0.75) / 6, 6);
  assert.ok(Math.abs(s.t - 3 / 6) < 1e-9, `t was ${s.t}`);
  assert.equal(s.stop, 2);
  assert.equal(s.atStop, true);
});

test('the car never drives backwards', () => {
  let prev = -1;
  for (let i = 0; i <= 200; i++) {
    const { t } = trackState(i / 200, 6);
    assert.ok(t >= prev, `t went from ${prev} to ${t} at step ${i}`);
    prev = t;
  }
});

test('six stops, the finish links the résumé, every real stop has a result', () => {
  assert.equal(stops.length, 6);
  assert.equal(stops.at(-1)!.cta!.href, site.resume);
  for (const s of stops.slice(0, -1)) assert.ok(s.result.length > 0, `${s.id} has no result`);
});

test('next from the last stop passed, even mid-drive', () => {
  // Driving between stop 3 and 4, trackState reports stop 2 (the last one passed).
  const s = trackState((3 + 0.25) / 6, 6);
  assert.equal(s.stop, 2);
  assert.equal(stepTarget(s.stop, 1, 6), 3);
  assert.equal(stepTarget(s.stop, -1, 6), 1);
});

test('before the first stop, next goes to stop 1 and prev stays there', () => {
  assert.equal(stepTarget(-1, 1, 6), 0);
  assert.equal(stepTarget(-1, -1, 6), 0);
});

test('next from the finish laps back to stop 1', () => {
  assert.equal(stepTarget(5, 1, 6), 0);
  assert.equal(stepTarget(0, -1, 6), 0);
});

test('every stop has a short code and a headline stat for its card', () => {
  for (const s of stops) {
    assert.ok(/^[A-Z0-9]{2,6}$/.test(s.code), `${s.id} code "${s.code}"`);
    assert.ok(s.stat.length > 0 && s.stat.length <= 6, `${s.id} stat "${s.stat}"`);
    assert.ok(s.statLabel.length > 0, `${s.id} has no stat label`);
  }
});
