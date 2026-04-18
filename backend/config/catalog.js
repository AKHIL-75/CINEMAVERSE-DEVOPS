const fs = require("fs");
const path = require("path");

const frontendDataPath = path.resolve(__dirname, "../../frontend/movie-data.js");

function parseMovieTitlesFromDataFile(contents) {
  const detailKeyRegex = /window\.movieDetails\s*\[\s*["']([^"']+)["']\s*\]\s*=/g;
  const titles = [];

  let match = detailKeyRegex.exec(contents);
  while (match) {
    titles.push(match[1]);
    match = detailKeyRegex.exec(contents);
  }

  return [...new Set(titles)].map((title, index) => ({
    id: index + 1,
    title,
  }));
}

function getMovieCatalog() {
  try {
    if (!fs.existsSync(frontendDataPath)) {
      return [];
    }

    const fileContents = fs.readFileSync(frontendDataPath, "utf8");
    return parseMovieTitlesFromDataFile(fileContents);
  } catch (_error) {
    return [];
  }
}

module.exports = {
  getMovieCatalog,
};
