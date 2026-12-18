"use client";

import { useEffect, useState } from "react";

// Live London / Lagos clocks (docs/16 §4). Server renders "--:--" (no layout
// shift, no hydration mismatch); the client fills it in and ticks every 15s.
// Time zones come from the browser, so daylight-saving changes are automatic.

const fmt = (timeZone: string) =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  }).format(new Date());

export function CityClocks() {
  const [times, setTimes] = useState<{ london: string; lagos: string } | null>(
    null,
  );

  useEffect(() => {
    const tick = () =>
      setTimes({ london: fmt("Europe/London"), lagos: fmt("Africa/Lagos") });
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <dl className="figures label city-clocks" aria-label="Local times">
      <div>
        <dt>London</dt>
        <dd>{times?.london ?? "--:--"}</dd>
      </div>
      <div>
        <dt>Lagos</dt>
        <dd>{times?.lagos ?? "--:--"}</dd>
      </div>
    </dl>
  );
}
