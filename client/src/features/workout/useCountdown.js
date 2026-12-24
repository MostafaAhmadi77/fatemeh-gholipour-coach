// Second-by-second countdown used by the rest timer. add(15) extends a running countdown.
import { useCallback, useEffect, useRef, useState } from 'react';

export function useCountdown({ onTick, onDone } = {}) {
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [total, setTotal] = useState(0);
  const intervalRef = useRef(null);
  const leftRef = useRef(0);
  const callbacks = useRef({ onTick, onDone });
  callbacks.current = { onTick, onDone };

  const stop = useCallback(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  }, []);

  const start = useCallback(
    (seconds) => {
      stop();
      leftRef.current = seconds;
      setSecondsLeft(seconds);
      setTotal(seconds);
      intervalRef.current = setInterval(() => {
        leftRef.current -= 1;
        setSecondsLeft(leftRef.current);
        callbacks.current.onTick?.(leftRef.current);
        if (leftRef.current <= 0) {
          stop();
          callbacks.current.onDone?.();
        }
      }, 1000);
    },
    [stop],
  );

  const add = useCallback((seconds) => {
    leftRef.current += seconds;
    setSecondsLeft(leftRef.current);
    setTotal((current) => current + seconds);
  }, []);

  useEffect(() => stop, [stop]);

  return { secondsLeft, total, start, stop, add };
}
