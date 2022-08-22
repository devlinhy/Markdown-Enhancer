const FRONT_MATTER_BLOCK = /^---\n([\s\S]*?)\n---/;

/**
 * Extracts front matter from a Markdown body, returning metadata and rest of the body.
 */
function parseFrontMatter(markdown) {
  const match = markdown.match(FRONT_MATTER_BLOCK);
  if (!match) {
    return { meta: {}, body: markdown };
  }
  const metaLines = match[1].split('\n');
  const meta = metaLines.reduce((acc, line) => {
    const [key, value] = line.split(':').map((part) => part.trim());
    if (key) acc[key] = value || '';
    return acc;
  }, {});
  return { meta, body: markdown.slice(match[0].length) };
}

/**
 * Finds simple backlinks by scanning note bodies for titles wrapped in [[brackets]].
 */
function findBacklinks(notes, title) {
  const anchor = `[[${title.trim()}]]`;
  return notes.filter((note) => note.body.includes(anchor));
}

module.exports = { parseFrontMatter, findBacklinks };
