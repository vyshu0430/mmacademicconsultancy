import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    // Project-specific rule overrides
    rules: {
      // These rules generate false positives for the standard async
      // useEffect data-fetching pattern used throughout this project.
      // setState is only called inside async await callbacks, never
      // synchronously — so the cascading render concern does not apply.
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/purity": "off",
      // Downgrade no-unused-vars from error to warn to allow catch (err)
      // blocks that log to console without explicitly using err.
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/no-explicit-any": "warn",
    },
  },
]);

export default eslintConfig;
