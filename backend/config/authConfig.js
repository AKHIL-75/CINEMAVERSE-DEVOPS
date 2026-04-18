const fs = require("fs");
const path = require("path");

const frontendAuthPath = path.resolve(__dirname, "../../frontend/auth.js");

function extractValue(contents, keyName) {
  const regex = new RegExp(`const\\s+${keyName}\\s*=\\s*["']([^"']+)["']`);
  const match = contents.match(regex);
  return match ? match[1] : "";
}

function getAuthConfigSummary() {
  const fromEnv = {
    supabaseUrl: process.env.SUPABASE_URL || "",
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY || "",
  };

  if (fromEnv.supabaseUrl || fromEnv.supabaseAnonKey) {
    return fromEnv;
  }

  try {
    if (!fs.existsSync(frontendAuthPath)) {
      return fromEnv;
    }

    const authScript = fs.readFileSync(frontendAuthPath, "utf8");

    return {
      supabaseUrl: extractValue(authScript, "SUPABASE_URL"),
      supabaseAnonKey: extractValue(authScript, "SUPABASE_ANON_KEY"),
    };
  } catch (_error) {
    return fromEnv;
  }
}

module.exports = {
  getAuthConfigSummary,
};
