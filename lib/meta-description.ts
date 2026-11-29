/** Search engines show roughly 155–160 characters of a meta description. */
export const META_DESCRIPTION_MAX_CHARS = 155;

/** Strips the markdown/MDX syntax that would otherwise leak into plain text. */
const toPlainText = (markdown: string): string =>
  markdown
    .replace(/^\s*(import|export)\s.*$/gm, '') // MDX imports/exports
    .replace(/<[^>]+>/g, '') // JSX/HTML tags
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '') // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // links → their text
    .replace(/`([^`]*)`/g, '$1') // inline code
    .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, '') // headings, quotes, lists
    .replace(/(\*\*|__|\*|_|~~)(.+?)\1/g, '$2') // emphasis
    .replace(/\s+/g, ' ')
    .trim();

/**
 * A meta description from a post's markdown body: its opening text, cut at a
 * word boundary so it fits what search engines display.
 */
export const excerptForMetaDescription = (
  markdown: string,
  maxChars: number = META_DESCRIPTION_MAX_CHARS,
): string => {
  const text = toPlainText(markdown);
  if (text.length <= maxChars) {
    return text;
  }
  const cut = text.slice(0, maxChars - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trimEnd() + '…';
};
