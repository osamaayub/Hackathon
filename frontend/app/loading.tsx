import { PageSkeleton } from '@/components/layout';

// Shown instantly while a route segment streams in (React Suspense under the hood).
export default function Loading() {
  return <PageSkeleton />;
}
