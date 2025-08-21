import { useEffect, useCallback } from "react";

interface UseInfiniteScrollOptions {
  element: React.RefObject<HTMLElement>;
  callback: () => void;
  offset?: number;
  disabled?: boolean;
}

export function useInfiniteScroll({
  element,
  callback,
  offset = 100,
  disabled = false,
}: UseInfiniteScrollOptions) {
  const handleScroll = useCallback(() => {
    const el = element.current;
    if (!el || disabled) return;

    const scrollBottom = el.scrollTop + el.clientHeight;
    const scrollHeight = el.scrollHeight;

    if (scrollBottom >= scrollHeight - offset) {
      callback();
    }
  }, [element, callback, offset, disabled]);

  useEffect(() => {
    const el = element.current;
    if (!el || disabled) return;

    el.addEventListener("scroll", handleScroll);
    return () => {
      el.removeEventListener("scroll", handleScroll);
    };
  }, [element, handleScroll, disabled]);
}
