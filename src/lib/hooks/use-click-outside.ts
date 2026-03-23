"use client";

import { useCallback, useEffect, useRef } from "react";

export function useClickOutside(callback: () => void) {
  const ref = useRef(null);

  const onClickOutside = useCallback(
    (event: PointerEvent) => {
      if (event.target !== ref.current) {
        callback();
      }
    },
    [callback],
  );

  useEffect(() => {
    const controller = new AbortController();
    document.addEventListener("click", onClickOutside, {
      signal: controller.signal,
    });
    return () => controller.abort();
  }, [onClickOutside]);

  return ref;
}
