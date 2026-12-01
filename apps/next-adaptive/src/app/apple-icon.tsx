import { ImageResponse } from 'next/og';

import { reactjsFill } from '~/components/icons/paths';
import { siteConfig } from '~/config/site';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

/** Home-screen icon for iOS: the site's mark on its light background. */
const AppleIcon = () =>
  new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: siteConfig.backgroundColor,
      }}
    >
      <svg width="140" height="140" viewBox="0 0 24 24" fill={siteConfig.themeColor}>
        <path d={reactjsFill} />
      </svg>
    </div>,
    size
  );

export default AppleIcon;
