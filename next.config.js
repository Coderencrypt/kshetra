const path = require("node:path");

module.exports = {
  outputFileTracingRoot: path.resolve(__dirname),
  webpack(config) {
    config.resolve.alias["@"] = path.resolve(__dirname);
    return config;
  },
};
