const fs = require('fs');
const path = require('path');
const { parseFrontMatter, findBacklinks } = require('./parser');

function loadNotes(baseDir = path.resolve(__dirname, '../notes')) {
  return fs.readdirSync(baseDir)
    .filter((name) => name.endsWith('.md'))
    .map((file) => {
      const filePath = path.join(baseDir, file);
      const body = fs.readFileSync(filePath, 'utf8');
      const { meta, body: content } = parseFrontMatter(body);
      return { title: file.replace(/\.md$/, ''), meta, body: content.trim() };
    });
}

function summarize(notes) {
  const moods = notes.reduce((acc, note) => {
    const mood = note.meta.mood || 'undisclosed';
    acc[mood] = (acc[mood] || 0) + 1;
    return acc;
  }, {});
  return {
    count: notes.length,
    moods,
    backlinks: notes.map((note) => ({
      title: note.title,
      links: findBacklinks(notes, note.title)
    }))
  };
}

if (require.main === module) {
  const notes = loadNotes();
  const report = summarize(notes);
  console.log('AuroraDocs freshness check:');
  console.log(`notes scanned: ${report.count}`);
  Object.entries(report.moods).forEach(([mood, tally]) => {
    console.log(` - ${mood}: ${tally} note(s)`);
  });
  report.backlinks.forEach((entry) => {
    if (entry.links.length) {
      console.log(`[*] ${entry.title} is referenced by ${entry.links.length} note(s)`);
    }
  });
}

module.exports = { loadNotes, summarize };
