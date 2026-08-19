/** Corporate editorial dark: optional browser conversion events kept separate from visual components. */
export function trackEvent(event: string, data?: Record<string, string>) {
  const analytics = (
    window as unknown as {
      umami?: {
        track?: (eventName: string, eventData?: Record<string, string>) => void;
      };
    }
  ).umami;
  analytics?.track?.(event, data);
}
