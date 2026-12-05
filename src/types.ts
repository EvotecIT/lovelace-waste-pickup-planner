export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_updated?: string;
}
export interface HomeAssistant {
  states: Record<string, HassEntity>;
  config: { time_zone: string };
  locale?: { language?: string };
  language?: string;
  /** Entity registry display entries; only the owning device is read. */
  entities?: Record<string, { device_id?: string | null }>;
  /** Device registry entries; only the parent link is read. */
  devices?: Record<string, { via_device_id?: string | null }>;
  connection: object;
  callApi<T>(method: string, path: string): Promise<T>;
}
export interface CollectionEvent {
  sourceId: string;
  entityId: string;
  date: string;
  label: string;
  /** Original provider label preserves bin identity after a local display-name override. */
  originalLabel?: string;
  typeId?: string;
  icon?: string;
  picture?: string;
  color?: string;
  colorSource?: "source" | "customize" | "default";
}
export interface TypeOverride {
  type: string;
  source?: string;
  label?: string;
  name?: string;
  color?: string;
  icon?: string;
  picture?: string;
  hidden?: boolean;
}
export interface CardConfig {
  type: string;
  entity?: string;
  entities?: string[];
  title?: string;
  layout?: "compact" | "hero" | "schedule" | "overview" | "wall";
  appearance?: "native" | "modern" | "minimal";
  density?: "comfortable" | "compact";
  show_source?: boolean;
  days_to_show?: number;
  max_groups?: number;
  show_artwork?: boolean;
  show_updated?: boolean;
  show_manage_bins?: boolean;
  /** Local hour (0–23) from which the card says "Put out tonight" for tomorrow's bins. */
  evening_hour?: number;
  /** The 14-day strip of bin colours; on by default in hero and overview. */
  show_strip?: boolean;
  locale?: string;
  overrides?: TypeOverride[];
  tap_action?: {
    action: "details" | "more-info" | "navigate" | "none";
    navigation_path?: string;
  };
}
export interface SourceIssue {
  source: string;
  reason: "sourceUnavailable" | "sourceUnsupported" | "sourceInvalid" | "sourceLoadFailed";
}
export interface ScheduleSnapshot {
  events: CollectionEvent[];
  status: "loading" | "ready" | "stale" | "empty" | "unavailable";
  rangeStart: string;
  rangeEnd: string;
  timeZone: string;
  fetchedAt?: string;
  messages: SourceIssue[];
}
export interface DateGroup {
  date: string;
  events: CollectionEvent[];
}
