const express = require("express");
const { getMovies } = require("../controllers/moviesController");
const { getUsers } = require("../controllers/usersController");

const router = express.Router();

router.get("/movies", getMovies);
router.get("/users", getUsers);

module.exports = router;
