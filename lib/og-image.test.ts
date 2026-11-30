// @vitest-environment node
import { describe, expect, it } from 'vitest';

import { OG_IMAGE_SIZE, renderOgImage } from './og-image';

/** Width and height from a PNG's IHDR chunk. */
const pngSize = (png: Buffer) => ({
  width: png.readUInt32BE(16),
  height: png.readUInt32BE(20),
});

describe('renderOgImage', () => {
  it('renders a 1200×630 PNG', async () => {
    const png = await renderOgImage({
      title: 'The pull request isn’t dead. The diff just isn’t enough.',
      description: 'Keep the code as the record.',
      host: 'tdeekens.name',
    });
    expect(png.subarray(1, 4).toString()).toBe('PNG');
    expect(pngSize(png)).toEqual(OG_IMAGE_SIZE);
  });

  it('renders without a description', async () => {
    const png = await renderOgImage({ title: 'Short', host: 'tdeekens.name' });
    expect(pngSize(png)).toEqual(OG_IMAGE_SIZE);
  });
});
