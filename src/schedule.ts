import type { CardConfig, CollectionEvent, DateGroup } from "./types.ts";
import { binKey, collectionOrder, collectionOverride } from "./collections.ts";
export function projectEvents(
  events: CollectionEvent[],
  config: CardConfig,
  start: string,
  end: string,
): CollectionEvent[] {
  const unique = new Map<string, CollectionEvent>();
  for (const event of events) {
    if (event.date < start || event.date >= end) continue;
    const override = collectionOverride(event, config.overrides);
    if (override?.hidden) continue;
    const key = JSON.stringify([
      binKey(event),
      event.date,
      event.color,
      event.colorSource,
      event.icon,
    ]);
    if (!unique.has(key))
      unique.set(key, {
        ...event,
        originalLabel: event.originalLabel ?? event.label,
        label: override?.name ?? event.label,
        color: override?.color ?? event.color,
        colorSource: override?.color ? "customize" : event.colorSource,
        icon: override?.icon ?? event.icon,
        ...(override?.picture ? { picture: override.picture } : {}),
      });
  }
  return [...unique.values()].sort(collectionOrder(config.locale));
}
export function groupEvents(events: CollectionEvent[]): DateGroup[] {
  const groups = new Map<string, CollectionEvent[]>();
  for (const event of events) {
    const group = groups.get(event.date) ?? [];
    group.push(event);
    groups.set(event.date, group);
  }
  return [...groups].map(([date, entries]) => ({ date, events: entries }));
}
export function artworkColor(event: CollectionEvent): string | undefined {
  return event.colorSource === "source" || event.colorSource === "customize"
    ? event.color
    : undefined;
}
