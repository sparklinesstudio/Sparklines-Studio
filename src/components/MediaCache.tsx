"use client";

import { useEffect } from "react";

export function MediaCache() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    void navigator.serviceWorker.register("/media-cache-worker.js", { scope: "/" }).catch(() => {
      // HTTP/CDN caching still works in browsers that disallow service workers.
    });
  }, []);
  return null;
}
