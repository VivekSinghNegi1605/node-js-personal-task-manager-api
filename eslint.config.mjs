import globals from "globals";
import pluginJs from "@eslint/js";

/** @type {import('eslint').Linter.Config[]} */
export default [
  { files: ["**/*.js"], languageOptions: { sourceType: "commonjs" } },
  { languageOptions: { globals: globals.browser } },
  pluginJs.configs.recommended,
  {
    extends: "airbnb-base",
    env: {
      node: true,
      browser: false,
    },
    rules: {
      semi: ["error", "always"],
      "no-unused-vars": ["error", { vars: "all", args: "none" }],
    },
    ignores: ["node_modules/"],
  },
];
