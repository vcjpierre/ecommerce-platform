import { useCallback, useEffect, useRef } from "react";

export default function useInfiniteScroll(
  onLoadMore: () => void,
  hasMore: boolean
) {
  const observer = useRef<IntersectionObserver | null>(null);

  const sentinelRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (observer.current) observer.current.disconnect();
      if (!node || !hasMore) return;
      observer.current = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) onLoadMore();
        },
        { rootMargin: "200px" }
      );
      observer.current.observe(node);
    },
    [onLoadMore, hasMore]
  );

  useEffect(() => {
    return () => observer.current?.disconnect();
  }, []);

  return sentinelRef;
}
