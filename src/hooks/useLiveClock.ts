import { useEffect, useState } from "react";

function format(now: Date): string {
  const d = now.toLocaleDateString("en-CA", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const t = now.toLocaleTimeString("en-CA", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  return `${d} · ${t}`;
}

export function useLiveClock(): string {
  const [value, setValue] = useState(() => format(new Date()));
  useEffect(() => {
    const id = setInterval(() => setValue(format(new Date())), 1000);
    return () => clearInterval(id);
  }, []);
  return value;
}
