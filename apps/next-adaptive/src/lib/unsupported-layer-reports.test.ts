import { afterEach, describe, expect, it, vi } from 'vitest';

import { muteUnsupportedLayerReports } from './unsupported-layer-reports';

const drawingLayer = { states: [], events: [], visible: true, name: 'Drawing 11', type: 'Drawing' };

describe('muteUnsupportedLayerReports', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('drops the runtime report for a layer it cannot draw', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const restore = muteUnsupportedLayerReports();

    console.error(drawingLayer);

    expect(spy).not.toHaveBeenCalled();
    restore();
  });

  it.each([
    ['an Error', [new Error('Scene download failed')]],
    ['a message', ['Something else went wrong']],
    ['another kind of layer', [{ ...drawingLayer, type: 'Mesh' }]],
    ['a layer with more arguments', [drawingLayer, 'context']],
    ['nothing', []],
  ])('lets %s through', (_name, args) => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const restore = muteUnsupportedLayerReports();

    console.error(...args);

    expect(spy).toHaveBeenCalledWith(...args);
    restore();
  });

  it('puts console.error back when it stops', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const restore = muteUnsupportedLayerReports();

    restore();
    console.error(drawingLayer);

    expect(spy).toHaveBeenCalledWith(drawingLayer);
  });

  it('does not undo a wrapper that someone else installed afterwards', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const restore = muteUnsupportedLayerReports();
    const laterWrapper = vi.fn();
    console.error = laterWrapper;

    restore();

    expect(console.error).toBe(laterWrapper);
  });
});
