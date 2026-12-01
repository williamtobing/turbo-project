/**
 * The 3D scene on the phone contains hand-drawn vector layers of a type ("Drawing") that the
 * Spline runtime cannot draw. While the scene loads, the runtime reports every one of them with
 * `console.error(layer)` (117 reports for this scene) and then carries on; the scene looks right
 * without them. In development Next.js shows those reports as "6 Issues".
 *
 * The real fix is to export the scene again without those layers. Until then this drops exactly
 * those reports and lets everything else through.
 *
 * This file and its test are the only places allowed to touch `console` (see eslint.config.ts).
 */
const isUnsupportedLayerReport = (args: unknown[]): boolean => {
  const [first] = args;

  return (
    args.length === 1 &&
    typeof first === 'object' &&
    first !== null &&
    'type' in first &&
    first.type === 'Drawing'
  );
};

/** Starts dropping the reports. Returns the function that stops again. */
export const muteUnsupportedLayerReports = (): (() => void) => {
  const original = console.error;

  const filtered = (...args: unknown[]) => {
    if (isUnsupportedLayerReport(args)) return;
    original(...args);
  };
  console.error = filtered;

  return () => {
    // Leave it alone if something else has wrapped console.error since: undoing ours would undo theirs
    if (console.error === filtered) console.error = original;
  };
};
