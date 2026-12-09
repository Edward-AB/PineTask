import LoadingSkeleton from '../shared/LoadingSkeleton.jsx';

const block = (height, marginBottom = 0) => (
  <LoadingSkeleton height={height} style={{ borderRadius: 14, marginBottom }} />
);

/** Warm shimmer placeholder in the shape of the three dashboard columns. */
export default function DashboardSkeleton({ narrow }) {
  return (
    <div style={{ padding: narrow ? 12 : '14px 20px', maxWidth: 1400, margin: '0 auto' }}>
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 260px' }}>
          {block(200, 12)}
          {block(300)}
        </div>
        <div style={{ flex: '2 1 300px' }}>
          {block(180, 10)}
          {block(320)}
        </div>
        <div style={{ flex: '1.4 1 300px' }}>{block(512)}</div>
      </div>
    </div>
  );
}
