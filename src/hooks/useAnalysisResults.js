"use client";

import {
  useMemo,
  useSyncExternalStore,
} from "react";

import {
  CATEGORIES,
  sortScores,
} from "@/utils/analysis";

function subscribe(callback) {
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot() {
  try {
    return (
      sessionStorage.getItem("skinstric-analysis") || ""
    );
  } catch {
    return "";
  }
}

function getServerSnapshot() {
  return null;
}

export default function useAnalysisResults() {
  const stored = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const results = useMemo(() => {
    if (!stored) return null;

    try {
      const parsed = JSON.parse(stored);

      const valid = CATEGORIES.every(
        ({ id }) => sortScores(parsed?.[id]).length > 0
      );

      return valid ? parsed : null;
    } catch {
      return null;
    }
  }, [stored]);

  return {
    results,
    loading: stored === null,
  };
}