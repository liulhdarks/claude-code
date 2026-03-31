declare module 'bun:bundle' {
  /**
   * Feature flag function used by Bun's bundler for dead code elimination.
   * In non-Bun environments, all features are disabled (return false).
   */
  export function feature(name: string): boolean;
}
