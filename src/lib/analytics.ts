import { track } from "@vercel/analytics";

type EventPayload = Record<string, string | number | boolean>;

export function trackSiteEvent(eventName: string, data?: EventPayload): void {
  try {
    track(eventName, data);
  } catch {
    // Ignore when blocked by privacy extensions or offline
  }

  try {
    const win = window as Window & {
      gtag?: (cmd: string, event: string, params?: EventPayload) => void;
    };
    if (typeof win.gtag === "function") {
      win.gtag("event", eventName, data);
    }
  } catch {
    // Ignore gtag failure
  }
}
