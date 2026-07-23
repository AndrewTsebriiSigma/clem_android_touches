import { useEffect, useRef, useState } from "react";

/**
 * A gently "live" community member counter. Starts from `base` and ticks up by a
 * small random amount every few seconds so the home page feels active.
 */
export function useLiveMembers(base: number): number {
  const [value, setValue] = useState(base);
  const ref = useRef(base);

  useEffect(() => {
    ref.current = Math.max(ref.current, base);
    setValue(ref.current);
    const id = setInterval(() => {
      ref.current += Math.floor(Math.random() * 3) + 1; // +1..3
      setValue(ref.current);
    }, 4000);
    return () => clearInterval(id);
  }, [base]);

  return value;
}
