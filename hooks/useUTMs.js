"use client";

import { useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
];

export function useUTMs() {
  const searchParams = useSearchParams();

  useEffect(() => {
    if (typeof window === "undefined") return;

    let hasNewUtms = false;
    const currentUtms = {};

    UTM_KEYS.forEach((key) => {
      const value = searchParams.get(key);
      if (value) {
        currentUtms[key] = value;
        hasNewUtms = true;
      }
    });

    if (!hasNewUtms) return;

    UTM_KEYS.forEach((key) => {
      if (currentUtms[key]) {
        sessionStorage.setItem(key, currentUtms[key]);
      }
    });

    if (!sessionStorage.getItem("initial_utm_url")) {
      sessionStorage.setItem("initial_utm_url", window.location.href);
    }
  }, [searchParams]);

  return useMemo(() => {
    if (typeof window === "undefined") {
      return {
        submission_url: "",
        initial_utm_url: "",
      };
    }

    const utmValues = {};

    UTM_KEYS.forEach((key) => {
      utmValues[key] = searchParams.get(key) || sessionStorage.getItem(key) || "";
    });

    return {
      ...utmValues,
      submission_url: window.location.href,
      initial_utm_url: sessionStorage.getItem("initial_utm_url") || "",
    };
  }, [searchParams]);
}
