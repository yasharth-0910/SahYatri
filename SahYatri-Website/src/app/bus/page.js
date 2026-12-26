'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ago, isLive, latestPerBus, level, useRecords } from '../lib/bus';

const FILTERS = [['all', 'All'], ['low', 'Seats free'], ['medium', 'Filling up'], ['high', 'Crowded']];

export default function BusListing() {
  const { records, failed, now } = useRecords();
  const [filter, setFilter] = useState('all');

  const buses = latestPerBus(records ?? []);
  const shown = buses.filter((b) => filter === 'all' || level(b).key === filter);
  const live = buses.filter((b) => isLive(b, now));
  const riders = live.reduce((sum, b) => sum + b.occupancy, 0);

  return (
    <main className="page">
      <h1>Live buses</h1>
      <p className="lede" aria-live="polite">
        {records === null
          ? failed ? 'Could not reach the bus server. Trying again every 10 seconds.' : 'Contacting the bus server. This can take a minute if it has been asleep.'
          : `${live.length} of ${buses.length} ${buses.length === 1 ? 'bus' : 'buses'} reporting, ${riders} passengers on board.${failed ? ' Connection lost, showing the last reading.' : ''}`}
      </p>

      {buses.length > 0 && (
        <div className="filters" role="group" aria-label="Filter by crowding">
          {FILTERS.map(([key, label]) => (
            <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}</button>
          ))}
        </div>
      )}

      {shown.length > 0 ? (
        <ul className="board">
          {shown.map((b) => {
            const l = level(b);
            return (
              <li key={b.camera_id}>
                <Link href={`/bus/${encodeURIComponent(b.camera_id)}`} className={isLive(b, now) ? '' : 'offline'}>
                  <span className="id">{b.camera_id}</span>
                  <span className="meter"><span className={l.key} style={{ width: `${Math.min(100, (b.occupancy / b.capacity) * 100)}%` }} /></span>
                  <span className="count">{b.occupancy}<small>/{b.capacity}</small></span>
                  <span className="state">
                    <b>{l.label}</b>
                    {isLive(b, now) ? `Updated ${ago(b.timestamp, now)}` : `Offline, last seen ${ago(b.timestamp, now)}`}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : records !== null && (
        <p className="empty">
          {buses.length ? 'No bus matches this filter.' : 'No bus has sent a reading yet. Start capture.py on a bus and it will appear here.'}
        </p>
      )}
    </main>
  );
}
