// Top view of the bus. We only know the head count, so seats fill from the front.
export default function SeatMap({ occupancy, capacity, level = 'low' }) {
  return (
    <div className="bus" role="img" aria-label={`${occupancy} of ${capacity} seats taken`}>
      <div className="seats" style={{ gridTemplateColumns: `repeat(${Math.ceil(capacity / 4)}, 1fr)` }}>
        {Array.from({ length: capacity }, (_, i) => (
          <span
            key={i}
            className={i < occupancy ? `seat taken ${level}` : 'seat'}
            // rows 1-2, aisle on row 3, rows 4-5
            style={{ gridRow: [1, 2, 4, 5][i % 4], gridColumn: Math.floor(i / 4) + 1 }}
          />
        ))}
      </div>
    </div>
  );
}
