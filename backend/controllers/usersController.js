const { getAuthConfigSummary } = require("../config/authConfig");

function getUsers(_req, res) {
  const auth = getAuthConfigSummary();

  res.json({
    source: "cinemaverse-backend",
    authProviderConfigured: Boolean(auth.supabaseUrl),
    items: [
      {
        id: 1,
        username: "demo-user",
        role: "viewer",
      },
    ],
  });
}

module.exports = {
  getUsers,
};
