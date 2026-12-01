import { Iphone14Pro } from '~/components/illustrations/iphone-14-pro';
import { SplineScene } from './spline-scene';

/**
 * The phone on the left of the desktop layout, with a 3D scene on its screen. Decoration only.
 * With "reduce motion" on there is no scene to show, so the phone is left out and the content
 * takes the full width.
 */
export const PhoneMockup = () => (
  <div aria-hidden className="relative hidden shrink-0 motion-safe:lg:block">
    <Iphone14Pro />

    <div className="absolute inset-0 overflow-hidden">
      <SplineScene />
    </div>

    {/* Dynamic island: a recording dot and the camera lens */}
    <div className="absolute top-8 flex w-full justify-center">
      <div className="flex h-8 w-30 items-center justify-end gap-1.5 rounded-full pr-1">
        <span className="flex size-6 items-center justify-center">
          <span className="size-1 animate-pulse rounded-full bg-chalky" />
        </span>
        <span className="flex size-6 items-center justify-center rounded-full bg-dark-gunmetal">
          <span className="size-4 rounded-full bg-bright-gray/50" />
        </span>
      </div>
    </div>
  </div>
);
