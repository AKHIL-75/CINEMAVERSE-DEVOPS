const path = require("path");

function sendPage(frontendDir, fileName) {
  return (_req, res) => {
    res.sendFile(path.join(frontendDir, fileName));
  };
}

function redirectToCleanRoute(cleanPath) {
  return (_req, res) => {
    res.redirect(cleanPath);
  };
}

module.exports = {
  sendPage,
  redirectToCleanRoute,
};
