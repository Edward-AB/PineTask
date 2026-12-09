import LoadingSkeleton from '../shared/LoadingSkeleton.jsx';

/** Warm shimmer shown while a page's code is loading. */
export default function PageSkeleton() {
  return (
    <div style={{ padding: '24px 20px', maxWidth: 900, margin: '0 auto' }}>
      <LoadingSkeleton width="40%" height={28} style={{ marginBottom: 16 }} />
      <LoadingSkeleton height={120} style={{ borderRadius: 14, marginBottom: 12 }} />
      <LoadingSkeleton height={220} style={{ borderRadius: 14 }} />
    </div>
  );
}
