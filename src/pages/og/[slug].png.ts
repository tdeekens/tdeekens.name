import { renderOgImage } from '@lib/og-image';
import { SITE_URL } from '@lib/site';
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';

/** `/og/<slug>.png` per post, drafts included so previews unfurl too. */
export const getStaticPaths = (async () =>
  (await getCollection('posts')).map((post) => ({
    params: { slug: post.id },
    props: { post },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ post: CollectionEntry<'posts'> }> = async ({
  props,
}) => {
  const png = await renderOgImage({
    title: props.post.data.title,
    description: props.post.data.description,
    host: new URL(SITE_URL).host.replace(/^www\./, ''),
  });
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png' },
  });
};
