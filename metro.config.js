// Learn more: https://docs.expo.dev/guides/customizing-metro
const { getDefaultConfig } = require("expo/metro-config");
const path = require("path");

const config = getDefaultConfig(__dirname);

// The `pre-requisites/` folder holds the legacy web app + reference material and
// has its own node_modules. Keep Metro from crawling it (avoids duplicate-module
// "haste" collisions during development).
const escaped = path.resolve(__dirname, "pre-requisites").replace(/[/\\]/g, "[/\\\\]");
config.resolver.blockList = new RegExp(`${escaped}[/\\\\].*`);

module.exports = config;
