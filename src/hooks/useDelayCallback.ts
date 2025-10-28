import { useEffect, useRef } from "react";

function useDelayCallback(callback: () => void, array: React.DependencyList, duration = 1000) {
  const timer = useRef<NodeJS.Timeout>();

  useEffect(() => {
    timer.current = setTimeout(() => {
      callback();
    }, duration);

    return () => {
      clearTimeout(timer.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, array);

  return null;
}

export default useDelayCallback;
