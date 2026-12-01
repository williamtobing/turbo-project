'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { catchError } from 'next/error';
import { cx } from 'class-variance-authority';

import { Icon } from '~/components/icons/icon';
import { reactjsFill } from '~/components/icons/paths';
import { muteUnsupportedLayerReports } from '~/lib/unsupported-layer-reports';

/** The 3D runtime is about 2 MB of JavaScript: it is fetched only when this component renders it. */
const Spline = dynamic(() => import('@splinetool/react-spline'), { ssr: false });

const SCENE_URL = 'https://prod.spline.design/ofF6nVnVhbWqHLFx/scene.splinecode';

/** Shown from the `lg` breakpoint up (the phone is hidden below it) and never with reduced motion. */
const SHOW_SCENE_QUERY = '(min-width: 64rem) and (prefers-reduced-motion: no-preference)';

const subscribe = (onChange: () => void) => {
  const mediaQuery = window.matchMedia(SHOW_SCENE_QUERY);
  mediaQuery.addEventListener('change', onChange);
  return () => mediaQuery.removeEventListener('change', onChange);
};
const getSnapshot = () => window.matchMedia(SHOW_SCENE_QUERY).matches;
const getServerSnapshot = () => false;

/**
 * The Spline component rethrows a failed scene download while rendering, which without a boundary
 * replaces the whole page with the error screen. This boundary shows the site's mark on the
 * phone's screen instead (https://nextjs.org/docs/app/api-reference/functions/catchError).
 */
const SceneBoundary = catchError(() => (
  <div className="absolute inset-0 flex items-center justify-center">
    <Icon path={reactjsFill} className="size-32 text-daisy-bush" />
  </div>
));

/** The animated character on the phone's screen. Decoration: the page is complete without it. */
export const SplineScene = () => {
  const shouldShow = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isLoaded, setIsLoaded] = useState(false);

  // The scene reports its unsupported layers while it loads, which starts after this effect has run
  useEffect(() => (shouldShow ? muteUnsupportedLayerReports() : undefined), [shouldShow]);

  if (!shouldShow) return null;

  return (
    <SceneBoundary>
      {!isLoaded && (
        <p className="absolute inset-0 flex items-center justify-center italic">{`<Loading... />`}</p>
      )}
      <Spline
        scene={SCENE_URL}
        onLoad={() => setIsLoaded(true)}
        className={cx('scale-125', !isLoaded && 'opacity-0')}
      />
    </SceneBoundary>
  );
};
