// Run: node --test src/scripts/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { trackState } from './journey-track.ts';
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
