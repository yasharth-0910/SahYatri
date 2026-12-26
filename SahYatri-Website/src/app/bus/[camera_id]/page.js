'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Line } from 'react-chartjs-2';
import { CategoryScale, Chart, Filler, LinearScale, LineElement, PointElement, Tooltip } from 'chart.js';
import SeatMap from '../../components/SeatMap';
import { ago, API_URL, isLive, level, useRecords } from '../../lib/bus';

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

const time = (t) => new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

export default function BusDetail() {
  const id = decodeURIComponent(useParams().camera_id);
  const { records, failed, now } = useRecords(`${API_URL}/${encodeURIComponent(id)}`);
  const latest = records?.[0];

  if (!latest) {
    return (
      <main className="page">
        <h1>Bus {id}</h1>
        <p className="lede">
          {records ? 'This bus has not sent any readings.' : failed ? 'Could not reach the bus server. Trying again every 10 seconds.' : 'Loading readings.'}
        </p>
        <Link href="/bus">Back to all buses</Link>
      </main>
    );
  }

  const counts = records.map((r) => r.occupancy);
  const l = level(latest);
  const stats = [
    ['Average', Math.round(counts.reduce((a, b) => a + b, 0) / counts.length)],
    ['Peak', Math.max(...counts)],
    ['Lowest', Math.min(...counts)],
    ['Crowded readings', records.filter((r) => level(r).key === 'high').length],
  ];
  const oldestFirst = [...records].reverse();

  return (
    <main className="page">
      <Link href="/bus">Back to all buses</Link>
      <h1>Bus {id}</h1>
      <p className="lede">
        {l.label}, {latest.occupancy} of {latest.capacity} seats taken.{' '}
        {isLive(latest, now) ? `Updated ${ago(latest.timestamp, now)}.` : `Offline, last seen ${ago(latest.timestamp, now)}.`}
      </p>

      <SeatMap occupancy={latest.occupancy} capacity={latest.capacity} level={l.key} />

      <dl className="stats">
        {stats.map(([name, value]) => (
          <div key={name}><dt>{name}</dt><dd>{value}</dd></div>
        ))}
      </dl>

      <h2>Last {records.length} readings</h2>
      <div className="chart">
        <Line
          data={{
            labels: oldestFirst.map((r) => time(r.timestamp)),
            datasets: [{ label: 'Passengers', data: oldestFirst.map((r) => r.occupancy), borderColor: '#2a8c96', backgroundColor: 'rgba(42,140,150,.18)', fill: true, stepped: true, pointRadius: 0 }],
          }}
          options={{
            maintainAspectRatio: false,
            interaction: { intersect: false, mode: 'index' },
            scales: {
              y: { beginAtZero: true, suggestedMax: latest.capacity, ticks: { color: '#7b8d94' }, grid: { color: 'rgba(123,141,148,.2)' } },
              x: { ticks: { color: '#7b8d94', maxTicksLimit: 8, maxRotation: 0 }, grid: { display: false } },
            },
          }}
        />
      </div>

      <details>
        <summary>Show the readings as a table</summary>
        <table>
          <thead><tr><th>Time</th><th>Passengers</th><th>Status</th></tr></thead>
          <tbody>
            {records.map((r) => (
              <tr key={r.id}><td>{new Date(r.timestamp).toLocaleString()}</td><td>{r.occupancy} of {r.capacity}</td><td>{level(r).label}</td></tr>
            ))}
          </tbody>
        </table>
      </details>
    </main>
  );
}
