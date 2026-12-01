import { ImageResponse } from 'next/og';

import { reactjsFill } from '~/components/icons/paths';
import { shareImage } from '~/config/metadata';
import { siteConfig } from '~/config/site';
import { profile } from '~/content/profile';

export const alt = shareImage.alt;
export const size = { width: shareImage.width, height: shareImage.height };
export const contentType = 'image/png';

/** Colours are written out: the share image is drawn outside the page, so CSS variables do not reach it. */
const colors = {
  myWhite: siteConfig.backgroundColor,
  bunker: '#101820',
  portage: '#879be8',
  chalky: '#e8d487',
  daisyBush: siteConfig.themeColor,
};

/**
 * The link preview (1200x630), built once at build time in the site's own style.
 * It is set in the image renderer's one built-in font, regular weight: sizes and colours carry the
 * hierarchy, since bold and italic would need their own font files.
 */
const OpengraphImage = () =>
  new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.myWhite,
        padding: 64,
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          border: `8px solid ${colors.bunker}`,
          borderRadius: 12,
          boxShadow: `16px 16px 0 ${colors.bunker}`,
          backgroundColor: colors.portage,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, padding: 16 }}>
          {[0, 1, 2].map((box) => (
            <div
              key={box}
              style={{
                width: 36,
                height: 36,
                border: `5px solid ${colors.bunker}`,
                borderRadius: 6,
              }}
            />
          ))}
        </div>

        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 32,
            padding: '0 56px',
            borderTop: `8px solid ${colors.bunker}`,
            backgroundColor: colors.chalky,
            color: colors.bunker,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 48 }}>Hi there,</div>
            <div style={{ display: 'flex', fontSize: 104, lineHeight: 1.1 }}>
              <span>I am&nbsp;</span>
              <span style={{ color: colors.daisyBush }}>{profile.firstName}</span>
            </div>
            <div style={{ fontSize: 44 }}>{`a ${profile.headline}`}</div>
          </div>

          <svg width="240" height="240" viewBox="0 0 24 24" fill={colors.daisyBush}>
            <path d={reactjsFill} />
          </svg>
        </div>
      </div>
    </div>,
    size
  );

export default OpengraphImage;
