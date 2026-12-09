/**
 * The wide dashboard layout: three columns (about 25% / flex / flex) that each
 * scroll on their own. The explicit height bounds the single grid row.
 */
export default function DashboardColumns({ left, middle, right }) {
  return (
    <div
      style={{
        height: 'calc(100vh - 76px)',
        padding: '14px 20px',
        display: 'grid',
        gridTemplateColumns: '25% minmax(0,1fr) minmax(0,1fr)',
        gridTemplateRows: 'minmax(0, 1fr)',
        gap: 14,
        overflow: 'hidden',
      }}
    >
      <div
        className="col-scroll"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          overflowY: 'auto',
          paddingRight: 2,
          paddingBottom: 14,
          minHeight: 0,
        }}
      >
        {left}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'hidden' }}>
        {middle}
      </div>
      {right}
    </div>
  );
}
