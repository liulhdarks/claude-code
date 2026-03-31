/**
 * Runtime shim for build-time MACRO constants
 * 
 * MACRO is normally inlined at build time during `bun build --compile`.
 * This shim provides runtime fallback values for development mode.
 */

// Read version from package.json if available
let version = '0.0.0-dev';
try {
  const pkg = require('../../package.json');
  version = pkg.version || version;
} catch {
  // Ignore errors reading package.json
}

// Define MACRO as a global constant
const MACRO = {
  VERSION: version,
  VERSION_CHANGELOG: '',
  ISSUES_EXPLAINER: 'open an issue at https://github.com/anthropics/claude-code/issues',
  PACKAGE_URL: '@anthropic-ai/claude-code',
} as const;

// Make it globally available
(globalThis as unknown as { MACRO: typeof MACRO }).MACRO = MACRO;

export { MACRO };
