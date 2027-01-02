import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { SITE_DESCRIPTION, SITE_NAME } from '@/lib/site';

// The picture shown when a link to the site is shared. X falls back to it too.
export const alt = SITE_NAME;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  // The renderer cannot use next/font, so it reads its own copy of the heading face.
  const serif = await readFile(join(process.cwd(), 'src/assets/fonts/cormorant-garamond-500.ttf'));

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          // The renderer reads no CSS variables: these repeat globals.css.
          background: '#F5EFE5',
          color: '#1C1915',
          fontFamily: 'Cormorant Garamond',
          padding: 80,
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 104, lineHeight: 1.05 }}>{SITE_NAME}</div>
        <div style={{ width: 112, height: 3, background: '#C9ADA7', margin: '40px 0' }} />
        <div style={{ fontSize: 40, color: '#895043' }}>{SITE_DESCRIPTION}</div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Cormorant Garamond', data: serif, weight: 500 }] },
  );
}
