const express = require("express");
const { sendPage, redirectToCleanRoute } = require("../controllers/pageController");

const PAGE_ROUTE_MAP = {
  "/": "index.html",
  "/movies": "movies.html",
  "/series": "series.html",
  "/watchlist": "watchlist.html",
  "/login": "login.html",
  "/about": "about.html",
  "/contact": "contact.html",
  "/gallery": "gallery.html",
  "/admin": "admin.html",
  "/reset-password": "reset-password.html",
  "/password-reset-new": "password-reset-new.html",
};

const LEGACY_REDIRECTS = {
  "/index.html": "/",
  "/movies.html": "/movies",
  "/series.html": "/series",
  "/watchlist.html": "/watchlist",
  "/login.html": "/login",
  "/about.html": "/about",
  "/contact.html": "/contact",
  "/gallery.html": "/gallery",
  "/admin.html": "/admin",
  "/reset-password.html": "/reset-password",
  "/password-reset-new.html": "/password-reset-new",
};

function pageRoutes(frontendDir) {
  const router = express.Router();

  Object.entries(PAGE_ROUTE_MAP).forEach(([routePath, fileName]) => {
    router.get(routePath, sendPage(frontendDir, fileName));
  });

  Object.entries(LEGACY_REDIRECTS).forEach(([legacyPath, cleanPath]) => {
    router.get(legacyPath, redirectToCleanRoute(cleanPath));
  });

  return router;
}

module.exports = pageRoutes;
