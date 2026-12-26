'use client';

import Link from 'next/link';
import { useState } from 'react';
import Sparkline from '../components/Sparkline';
import { ago, isLive, latestPerBus, level, useRecords } from '../lib/bus';

const FILTERS = [['all', 'All'], ['low', 'Seats free'], ['medium', 'Filling up'], ['high', 'Crowded']];

export default function BusListing() {
  const { records, failed, now } = useRecords();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const buses = latestPerBus(records ?? []);
  const live = buses.filter((b) => isLive(b, now));
  const shown = buses.filter(
    (b) => (filter === 'all' || level(b).key === filter) && b.camera_id.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const stats = [
    ['Buses online', live.length],
    ['Passengers on board', live.reduce((sum, b) => sum + b.occupancy, 0)],
    ['Crowded now', live.filter((b) => level(b).key === 'high').length],
  ];

  return (
    <main className="page">
      <h1>Live buses</h1>
      <p className="muted" aria-live="polite">
        {records === null
          ? failed ? 'Could not reach the server. Trying again every 10 seconds.' : 'Connecting. The server can take a minute to wake up.'
          : failed ? 'Connection lost. Showing the last readings.' : 'Updates every 10 seconds.'}
      </p>

      <dl className="stats">
        {stats.map(([name, value]) => (
          <div key={name} className="panel"><dt>{name}</dt><dd>{records ? value : '-'}</dd></div>
        ))}
      </dl>

      <div className="toolbar">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search bus number" aria-label="Search bus number" />
        <div className="segmented" role="group" aria-label="Filter by crowding">
          {FILTERS.map(([key, label]) => (
            <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}</button>
          ))}
        </div>
      </div>

      {shown.length > 0 ? (
        <ul className="grid-cards">
          {shown.map((b) => {
            const l = level(b);
            const online = isLive(b, now);
            const percent = Math.round((b.occupancy / b.capacity) * 100);
            return (
              <li key={b.camera_id}>
                <Link href={`/bus/${encodeURIComponent(b.camera_id)}`} className={`panel card ${l.key}`}>
                  <div className="row">
                    <h2>{b.camera_id}</h2>
                    <span className={online ? 'pill' : 'pill off'}>{online ? l.label : 'Offline'}</span>
                  </div>
                  <p className="big">{b.occupancy}<small> / {b.capacity} seats</small></p>
                  <div className="meter"><span style={{ width: `${Math.min(100, percent)}%` }} /></div>
                  <Sparkline records={records.filter((r) => r.camera_id === b.camera_id)} />
                  <p className="muted">{online ? `Updated ${ago(b.timestamp, now)}` : `Last seen ${ago(b.timestamp, now)}`}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : records !== null && (
        <p className="panel muted">
          {buses.length ? 'No bus matches your search or filter.' : 'No bus has sent a reading yet.'}
        </p>
      )}
    </main>
  );
}
