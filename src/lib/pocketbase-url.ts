// Shared by the client and next.config.ts (for next/image's remotePatterns).
// Override with NEXT_PUBLIC_POCKETBASE_URL, e.g. to point at a local instance.
export const POCKETBASE_URL =
  process.env.NEXT_PUBLIC_POCKETBASE_URL || 'https://taskkeeper-pb.braican.com';
