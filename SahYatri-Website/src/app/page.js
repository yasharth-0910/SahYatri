'use client';

import Link from 'next/link';
import SeatMap from './components/SeatMap';
import { isLive, latestPerBus, level, useRecords } from './lib/bus';

export default function Home() {
  const { records, now } = useRecords();
  const live = latestPerBus(records ?? []).find((r) => isLive(r, now));
  const shown = live ?? { occupancy: 26, capacity: 40 };

  return (
    <main className="page">
      <section className="hero">
        <h1>See how full the bus is before it reaches your stop.</h1>
        <p>A camera on board counts passengers every few seconds. You get the number, not the photo.</p>
        <Link href="/bus" className="button">View live buses</Link>
      </section>

      <figure className="showcase">
        <SeatMap {...shown} level={level(shown).key} />
        <figcaption>
          <strong>{shown.occupancy} of {shown.capacity}</strong>
          {live ? ` on bus ${live.camera_id} right now` : ' seats taken in this example'}
        </figcaption>
      </figure>

      <ol className="steps">
        <li><h2>The camera takes a photo</h2><p>A Raspberry Pi on the bus captures a frame every 5 seconds.</p></li>
        <li><h2>A model counts people</h2><p>YOLOv5 finds each person on a computer on the local network.</p></li>
        <li><h2>You see the count</h2><p>Only the number is sent on, to this site and the mobile app.</p></li>
      </ol>

      <footer>Built at JIIT Noida. 1st prize at BITBOX 5.0.</footer>
    </main>
  );
}
