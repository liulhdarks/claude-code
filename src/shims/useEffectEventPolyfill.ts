/**
 * React hooks polyfill for useEffectEvent
 * 
 * useEffectEvent is an experimental React 19 hook that requires support from
 * react-reconciler. The current react-reconciler version (0.31.0) doesn't
 * support useEffectEvent, so we provide a polyfill using useRef + useCallback.
 * 
 * This polyfill maintains the same behavior: returns a stable function that
 * always calls the latest version of the callback.
 */

import { useRef, useCallback, useInsertionEffect } from 'react';

/**
 * Polyfill for useEffectEvent - creates a stable callback that always calls
 * the latest version of the provided function.
 * 
 * This is useful when you want to read props/state in an effect without
 * re-triggering the effect, or when you want to pass a stable callback to
 * a memoized child component.
 */
export function useEffectEventPolyfill<T extends (...args: any[]) => any>(callback: T): T {
  const callbackRef = useRef<T>(callback);
  
  // Use useInsertionEffect to update the ref synchronously before any other effects run
  // This ensures the callback is always up-to-date when called
  useInsertionEffect(() => {
    callbackRef.current = callback;
  });
  
  // Return a stable function that calls the latest callback
  return useCallback((...args: Parameters<T>): ReturnType<T> => {
    return callbackRef.current(...args);
  }, []) as T;
}
