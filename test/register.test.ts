// @vitest-environment happy-dom
import { afterAll, describe, expect, it, vi } from 'vitest';

// The nine elements are defined by a guarded define after each class (no @customElement decorator): a second copy of
// the bundle on the page must not throw, and the tag names are the documented ones.
const TAGS = [
  'liquid-climate-card',
  'liquid-climate-tile',
  'liquid-climate-badge',
  'liquid-climate-cluster',
  'liquid-climate-sheet',
  'liquid-climate-card-editor',
  'liquid-climate-tile-editor',
  'liquid-climate-badge-editor',
  'liquid-climate-cluster-editor',
];

const define = vi.spyOn(customElements, 'define');
await import('../src/index');
const defined = define.mock.calls.map(([tag]) => tag);

// The second copy loads here at module level too, not inside a test: a module graph evaluated during a test counts as
// that test's coverage, so Stryker would run every module-level (static) mutant of src/ instead of ignoring it.
define.mockClear();
vi.resetModules();
const secondLoad = import('../src/index');
await secondLoad.catch(() => undefined);
const definedAgain = define.mock.calls.map(([tag]) => tag);
afterAll(() => define.mockRestore());

describe('custom elements', () => {
  it('defines exactly the nine documented tags, each once', () => {
    expect([...defined].sort()).toEqual([...TAGS].sort());
    expect(new Set(defined).size).toBe(defined.length);
  });

  it('a second copy of the bundle defines nothing again and does not throw', async () => {
    await expect(secondLoad).resolves.toBeDefined();
    expect(definedAgain).toEqual([]);
    for (const tag of TAGS) expect(customElements.get(tag)).toBeDefined();
  });
});
