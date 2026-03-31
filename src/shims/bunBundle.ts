/**
 * Runtime shim for bun:bundle
 * 
 * bun:bundle's feature() is only available during `bun build --compile`.
 * This shim provides a runtime fallback that returns false for all features.
 */

/**
 * Returns whether a build-time feature flag is enabled.
 * In runtime/development mode, all features are disabled.
 */
export function feature(_name: string): boolean {
  return false;
}
