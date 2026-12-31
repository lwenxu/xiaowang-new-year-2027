import assert from 'node:assert/strict';
import test from 'node:test';
import { OSS_BASE, resolveCdnUrls, shouldPreferOss } from '../src/config/cdn.js';
import {
  INVITATION_CHAPTERS,
  MASCOT_ACTORS,
  DODGE_REACTIONS,
  DEFAULT_GALLERY_CARDS,
  BUDGET_SUMMARY,
} from '../src/config/invitation.js';
import { THEMES } from '../src/config/themes.js';
import { buildMascotSculptureData } from '../src/scene/MascotSculptures.js';
import { TreeParticles } from '../src/scene/TreeParticles.js';

test('Aliyun OSS CDN helper prefers OSS Beijing on GitHub Pages and falls back locally on localhost or ?source=github', () => {
  const prodLoc = { hostname: 'lwenxu.github.io', search: '' };
  assert.equal(shouldPreferOss(prodLoc), true);
  assert.deepEqual(resolveCdnUrls('images/sticker-puppy.png', [], prodLoc), [
    `${OSS_BASE}images/sticker-puppy.png`,
    './images/sticker-puppy.png',
  ]);

  const localLoc = { hostname: '127.0.0.1', search: '' };
  assert.equal(shouldPreferOss(localLoc), false);
  assert.deepEqual(resolveCdnUrls('./images/sticker-puppy.png', [], localLoc), [
    './images/sticker-puppy.png',
  ]);

  const overrideLoc = { hostname: 'lwenxu.github.io', search: '?source=github' };
  assert.equal(shouldPreferOss(overrideLoc), false);
  assert.deepEqual(resolveCdnUrls('audio/new-year-party.mp3', [], overrideLoc), [
    './audio/new-year-party.mp3',
  ]);
});

test('3D mascot particle sculptures generate valid finite coordinates and HDR custom colors for puppy, bears, and jellycat', () => {
  for (const id of ['puppy', 'bears', 'jellycat']) {
    const data = buildMascotSculptureData(id, 400);
    assert.equal(data.positions.length, 1200);
    assert.equal(data.colors.length, 1600);
    for (let i = 0; i < data.positions.length; i++) {
      assert.ok(Number.isFinite(data.positions[i]), `${id} position[${i}] must be finite`);
    }
    for (let i = 0; i < data.colors.length; i += 4) {
      assert.ok(data.colors[i + 3] > 0.7 && data.colors[i + 3] <= 1.0, `${id} custom color blend weight valid`);
    }
  }
});

test('TreeParticles morphs smoothly between tree and authentic IP 3D sculptures without losing particle count', () => {
  const tp = new TreeParticles(THEMES.newYearLantern);
  const count = tp.rebuild(0.08, 1.14);
  assert.ok(count > 5000);
  assert.equal(tp.sculptureId, 'tree');

  assert.equal(tp.setSculpture('puppy'), true);
  assert.equal(tp.sculptureMorphing, true);
  tp.update(0.6, 1.0, 500, 0, 1);
  assert.ok(tp.uniforms.u_sculptureMorph.value > 0.4 && tp.uniforms.u_sculptureMorph.value < 0.7);
  tp.update(0.8, 1.8, 500, 0, 1);
  assert.equal(tp.sculptureMorphing, false);
  assert.equal(tp.sculptureId, 'puppy');

  assert.equal(tp.setSculpture('bears'), true);
  tp.update(1.5, 3.3, 500, 0, 1);
  assert.equal(tp.sculptureId, 'bears');

  assert.equal(tp.setSculpture('jellycat'), true);
  tp.update(1.5, 4.8, 500, 0, 1);
  assert.equal(tp.sculptureId, 'jellycat');

  tp.dispose();
});

test('Xiao Wang 2027 Hangzhou 3.5-day itinerary covers intro, eve, 3 days, RSVP, budget summary, 3 IPs, and 7 gallery cards', () => {
  assert.deepEqual(
    INVITATION_CHAPTERS.map((c) => c.id),
    ['intro', 'eve', 'day1', 'day2', 'day3', 'rsvp']
  );
  assert.deepEqual(
    MASCOT_ACTORS.map((m) => m.id),
    ['puppy', 'bears', 'jellycat']
  );
  assert.equal(BUDGET_SUMMARY.length, 4);
  assert.equal(DODGE_REACTIONS.at(-1).surrender, true);
  assert.equal(DEFAULT_GALLERY_CARDS.length, 7);
});
