'use client';

import { useEffect, useState } from 'react';

export const API_URL =
  process.env.NEXT_PUBLIC_BUS_API_URL || 'https://bus-api-ihcu.onrender.com/api/occupancy';

// The Pi sends every 5 seconds, so a minute of silence means the bus is offline.
const STALE_MS = 60_000;

export function level(record) {
  const ratio = record.occupancy / record.capacity;
  if (ratio > 0.8) return { key: 'high', label: 'Crowded' };
  if (ratio > 0.5) return { key: 'medium', label: 'Filling up' };
  return { key: 'low', label: 'Seats free' };
}

export const isLive = (record, now) => now - new Date(record.timestamp) < STALE_MS;

export function ago(timestamp, now) {
  const s = Math.max(0, Math.round((now - new Date(timestamp)) / 1000));
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return new Date(timestamp).toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' });
}

/** Polls every 10 seconds. Records come back newest first. */
export function useRecords(url = API_URL) {
  const [state, setState] = useState({ records: null, failed: false, now: 0 });

  useEffect(() => {
    let stopped = false;
    const load = async () => {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        data.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        if (!stopped) setState({ records: data, failed: false, now: Date.now() });
      } catch (error) {
        console.error('Error fetching data:', error);
        if (!stopped) setState((old) => ({ ...old, failed: true, now: Date.now() }));
      }
    };
    load();
    const timer = setInterval(load, 10_000);
    return () => {
      stopped = true;
      clearInterval(timer);
    };
  }, [url]);

  return state;
}

export const latestPerBus = (records) => {
  const seen = new Map();
  for (const r of records) if (!seen.has(r.camera_id)) seen.set(r.camera_id, r);
  return [...seen.values()].sort((a, b) => a.camera_id.localeCompare(b.camera_id));
};
