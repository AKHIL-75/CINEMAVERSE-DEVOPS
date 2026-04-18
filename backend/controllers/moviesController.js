const { getMovieCatalog } = require("../config/catalog");

function getMovies(_req, res) {
  const movies = getMovieCatalog();

  res.json({
    count: movies.length,
    source: "cinemaverse-backend",
    items: movies,
  });
}

module.exports = {
  getMovies,
};
