/**
 * Cuts `text` to at most `maxChars` including the trailing `…`, at the last
 * `separator` (e.g. ' ' for words, '\n\n' for paragraphs) when there is one.
 */
export function truncate(
  text: string,
  maxChars: number,
  separator: string,
): string {
  if (text.length <= maxChars) {
    return text;
  }
  const cut = text.slice(0, maxChars - 1);
  const lastBreak = cut.lastIndexOf(separator);
  return (lastBreak > 0 ? cut.slice(0, lastBreak) : cut).trimEnd() + '…';
}
