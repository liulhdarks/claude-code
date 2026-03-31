// Stub: TungstenLiveMonitor is an ant-only component not included in external builds
// This placeholder prevents import errors when loading REPL.tsx

import React from 'react';

/**
 * TungstenLiveMonitor - stub component for external builds
 * The actual implementation is ant-only and conditionally rendered via "external" === 'ant'
 */
export function TungstenLiveMonitor(): React.ReactElement | null {
  // Always returns null - this component is only rendered when "external" === 'ant'
  // which is always false in external builds
  return null;
}
