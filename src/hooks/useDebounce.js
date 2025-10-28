import { useCallback, useState } from "react";

export const useDebounce = (callback, delay) => {
  const [debounceTimer, setDebounceTimer] = useState(null);

  return useCallback((value) => {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }

    const newTimer = setTimeout(() => {
      callback(value);
    }, delay);

    setDebounceTimer(newTimer);
  }, [callback, delay, debounceTimer]);
};
