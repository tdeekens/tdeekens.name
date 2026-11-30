import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';

/** Open Graph images are 1200×630, the size every major platform crops to. */
export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

// Light theme colours from `styles/tailwind.css`.
const COLORS = {
  bg: '#fff',
  fg: '#000',
  subtle: '#4a5565', // gray-600
  muted: '#6a7282', // gray-500
  line: '#d1d5dc', // gray-300
};

const require = createRequire(import.meta.url);

// Satori reads TTF, OTF and WOFF but not WOFF2, hence @fontsource's WOFF.
const font = (weight: 500 | 800) =>
  readFileSync(
    require.resolve(
      `@fontsource/manrope/files/manrope-latin-${weight}-normal.woff`,
    ),
  );

let assets: { fonts: Buffer[]; avatar: string } | undefined;
const loadAssets = () => {
  assets ??= {
    fonts: [font(500), font(800)],
    avatar: `data:image/jpeg;base64,${readFileSync('public/me.jpg').toString('base64')}`,
  };
  return assets;
};

/** Shrinks long titles so they still fit in three lines. */
const titleSize = (title: string) =>
  title.length > 80 ? 56 : title.length > 50 ? 64 : 72;

type TOgImage = { title: string; description?: string; host: string };

/** Renders a post's Open Graph image as a PNG. */
export async function renderOgImage(props: TOgImage): Promise<Buffer> {
  const { fonts, avatar } = loadAssets();
  const svg = await satori(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
        width: OG_IMAGE_SIZE.width,
        height: OG_IMAGE_SIZE.height,
        padding: '72px 80px',
        backgroundColor: COLORS.bg,
        color: COLORS.fg,
        fontFamily: 'Manrope',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            fontSize: titleSize(props.title),
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            lineClamp: 3,
          }}
        >
          {props.title}
        </div>
        {props.description && (
          <div
            style={{
              marginTop: 28,
              fontSize: 30,
              fontWeight: 500,
              lineHeight: 1.4,
              color: COLORS.subtle,
              lineClamp: 2,
            }}
          >
            {props.description}
          </div>
        )}
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          paddingTop: 32,
          borderTop: `2px solid ${COLORS.line}`,
          fontSize: 28,
          fontWeight: 500,
        }}
      >
        <img
          src={avatar}
          alt=""
          width={64}
          height={64}
          style={{ borderRadius: 32, marginRight: 20 }}
        />
        <div style={{ fontWeight: 800 }}>Tobias Deekens</div>
        <div style={{ marginLeft: 'auto', color: COLORS.muted }}>
          {props.host}
        </div>
      </div>
    </div>,
    {
      ...OG_IMAGE_SIZE,
      fonts: [
        { name: 'Manrope', data: fonts[0], weight: 500, style: 'normal' },
        { name: 'Manrope', data: fonts[1], weight: 800, style: 'normal' },
      ],
    },
  );
  return new Resvg(svg, {
    fitTo: { mode: 'width', value: OG_IMAGE_SIZE.width },
  })
    .render()
    .asPng();
}
