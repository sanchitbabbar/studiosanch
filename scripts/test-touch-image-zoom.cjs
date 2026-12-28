const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

function gallery(enabled = true) {
  const ref = { current: null };
  const exports = {};
  const code = ts.transpileModule(fs.readFileSync(path.join(__dirname, '../app/hooks/useTouchImageZoom.ts'), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  vm.runInNewContext(code, { exports, require: () => ({ useRef: () => ref }) });
  let zoomed = false;
  let position = null;
  let prevented = 0;
  const capture = new Set();
  const target = {
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 300, height: 300 }),
    setPointerCapture: id => capture.add(id),
    hasPointerCapture: id => capture.has(id),
    releasePointerCapture: id => capture.delete(id),
  };
  const render = () => exports.default(enabled, zoomed, value => { zoomed = value; }, value => { position = value; });
  const event = (x, y, overrides = {}) => ({
    pointerType: 'touch', isPrimary: true, pointerId: 1, clientX: x, clientY: y,
    currentTarget: target, preventDefault: () => { prevented++; }, ...overrides,
  });
  const tap = (x = 150, y = 150) => {
    render().onPointerDown(event(x, y));
    render().onPointerUp(event(x, y));
  };
  return { render, event, tap, capture, get zoomed() { return zoomed; }, get position() { return position; }, get prevented() { return prevented; } };
}

test('tap opens zoom, drag explores image edges, and another tap closes zoom', () => {
  const g = gallery();
  g.tap();
  assert.equal(g.zoomed, true);
  assert.equal(g.render().style.touchAction, 'none');
  g.render().onPointerDown(g.event(150, 150));
  g.render().onPointerMove(g.event(350, -20));
  assert.equal(g.position.x, 100);
  assert.equal(g.position.y, 0);
  assert.equal(g.prevented, 1);
  g.render().onPointerUp(g.event(350, -20));
  assert.equal(g.zoomed, true);
  assert.equal(g.capture.size, 0);
  g.tap();
  assert.equal(g.zoomed, false);
  assert.equal(g.render().style.touchAction, undefined);
});

test('scrolling across an unzoomed image does not activate zoom or block scrolling', () => {
  const g = gallery();
  g.render().onPointerDown(g.event(100, 100));
  g.render().onPointerMove(g.event(100, 160));
  g.render().onPointerCancel();
  g.render().onPointerUp(g.event(100, 160));
  assert.equal(g.zoomed, false);
  assert.equal(g.prevented, 0);
  assert.equal(g.position, null);
});

test('a swipe is not treated as a tap even if no move event arrives', () => {
  const g = gallery();
  g.render().onPointerDown(g.event(100, 100));
  g.render().onPointerUp(g.event(100, 170));
  assert.equal(g.zoomed, false);
});

test('touch bindings leave mouse input and other products alone', () => {
  for (const [enabled, overrides] of [[true, { pointerType: 'mouse' }], [true, { isPrimary: false }], [false, {}]]) {
    const g = gallery(enabled);
    g.render().onPointerDown(g.event(100, 100, overrides));
    g.render().onPointerUp(g.event(100, 100, overrides));
    assert.equal(g.zoomed, false);
    assert.equal(g.prevented, 0);
    assert.equal(g.capture.size, 0);
  }
});
