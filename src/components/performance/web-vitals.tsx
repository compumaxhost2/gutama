"use client";

import { useReportWebVitals } from "next/web-vitals";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function WebVitals() {
  useReportWebVitals((metric) => {
    if (typeof window.gtag === "function") {
      window.gtag("event", metric.name, {
        event_category: "Web Vitals",
        event_label: metric.id,
        value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
        non_interaction: true,
      });
    }

    if (process.env.NODE_ENV === "development") {
      console.info("[Web Vitals]", metric.name, metric.value);
    }
  });

  return null;
}
