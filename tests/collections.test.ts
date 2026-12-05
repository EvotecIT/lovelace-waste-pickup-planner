import test from "node:test";
import assert from "node:assert/strict";
import { availableBins, binKey, binName, calendarSensorSwaps, collectionOrder, swapCalendarSource, nextBins, overrideInheritance, sourceName, suggestedSources } from "../src/collections.ts";
import { sensorEvents } from "../src/adapters.ts";
import { validateConfig } from "../src/config.ts";
import { projectEvents } from "../src/schedule.ts";
import type { HomeAssistant } from "../src/types.ts";

const config = { type: "custom:waste-pickup-planner-card", entity: "sensor.waste" };
const rows = [
  { date: "2026-10-12", type: "Small bio", type_id: "organic", color: "#123456", color_source: "source" },
  { date: "2026-10-12", type: "Large bio", type_id: "organic", color: "#FF00FF", color_source: "customize" },
];
const entity = { entity_id: "sensor.waste", state: "ready", attributes: { upcoming: rows } };
const events = sensorEvents(entity).events;
const project = (overrides = config as typeof config & { overrides?: import("../src/types.ts").TypeOverride[] }) =>
  projectEvents([...events, events[0]], overrides, "2026-10-01", "2026-11-01");

test("category aliases preserve distinct original names in individual bin choices", () => {
  const projected = project({ ...config, overrides: [{ type: "organic", name: "Bio", color: "#111111" }] });
  assert.deepEqual(projected.map(event => binName(event, projected)).sort(), ["Bio · Large bio", "Bio · Small bio"]);
  assert.deepEqual(projected.map(binKey).sort(), events.map(binKey).sort());
  assert.equal(binName(projected[0], [projected[0], { ...projected[0], date: "2026-10-20" }]), "Bio");
  const otherSource = { ...projected[1], sourceId: "sensor.other" };
  assert.equal(binName(projected[0], [projected[0], otherSource]), "Bio");
});

test("same provider labels distinguish type IDs before and after aliases or missing records", () => {
  const raw = sensorEvents({ ...entity, attributes: { upcoming: [
    { date: "2026-10-12", type: "Bio", type_id: "food", color: "#111111" },
    { date: "2026-10-12", type: "Bio", type_id: "garden", color: "#111111" },
  ] } }).events;
  const check = (choices: typeof raw) => assert.deepEqual(choices.map(e => binName(e, choices)), ["Bio · food", "Bio · garden"]);
  check(raw);
  const projected = projectEvents(raw, config, "2026-10-01", "2026-11-01");
  check(projected);
  const aliases = projected.map(e => ({ ...e, label: "Organic" }));
  assert.deepEqual(aliases.map(e => binName(e, aliases)), ["Organic · food", "Organic · garden"]);
  const saved = raw.map(e => ({ sourceId: e.sourceId, typeId: e.typeId, originalLabel: e.label, label: e.label }));
  assert.deepEqual(saved.map(e => binName(e, saved)), ["Bio · food", "Bio · garden"]);
  assert.equal(binName(raw[0], [raw[0], { ...raw[0], date: "2026-10-20" }]), "Bio");
  const legacy = { ...raw[0], typeId: undefined };
  assert.equal(binName(legacy, [legacy, raw[0]]), "Bio");
  assert.equal(binName(raw[0], [legacy, raw[0]]), "Bio · food");
  assert.deepEqual(raw.map(binKey), projected.map(binKey));
});

test("distinct provider bins in one category survive while repeated records deduplicate", () => {
  assert.deepEqual(project().map(e => [e.label, e.color]), [["Large bio", "#FF00FF"], ["Small bio", "#123456"]]);
});

test("local bin appearance is source-scoped and resetting color restores integration metadata", () => {
  const override = { type: "organic", source: "sensor.waste", label: "Small bio", color: "#ABCDEF", name: "Kitchen" };
  const projected = project({ ...config, overrides: [override] });
  assert.equal(projected.find(e => e.label === "Kitchen")?.color, "#ABCDEF");
  assert.equal(projected.find(e => e.label === "Large bio")?.color, "#FF00FF");
  const other = projectEvents([{ ...events[0], sourceId: "sensor.other" }], { ...config, overrides: [override] }, "2026-10-01", "2026-11-01");
  assert.equal(other[0].label, "Small bio");
  const reset = project({ ...config, overrides: [{ ...override, color: undefined }] });
  assert.equal(reset.find(e => e.label === "Kitchen")?.color, "#123456");
  assert.equal(reset.find(e => e.label === "Kitchen")?.colorSource, "source");
});

test("specific bin fields take precedence while existing category settings still apply", () => {
  const projected = project({ ...config, overrides: [
    { type: "organic", color: "#111111", icon: "mdi:leaf" },
    { type: "organic", source: "sensor.waste", label: "Small bio", color: "#222222" },
  ] });
  assert.equal(projected.find(e => e.label === "Small bio")?.color, "#222222");
  assert.equal(projected.find(e => e.label === "Small bio")?.icon, "mdi:leaf");
  assert.equal(projected.find(e => e.label === "Large bio")?.color, "#111111");
  const duplicate = project({ ...config, overrides: [{ type: "organic", name: "Bio" }, { type: "organic", hidden: true }] });
  assert.equal(duplicate.length, 2);
  assert.ok(duplicate.every(e => e.label === "Bio"));
});

test("bin pictures use the most specific override without changing other bins", () => {
  const category = { type: "organic", picture: "/local/bins/organic.png" };
  const bin = { type: "organic", source: "sensor.waste", label: "Small bio",
    picture: "/local/bins/Kitchen%20waste.webp" };
  const projected = project({ ...config, overrides: [category, bin] });
  assert.equal(projected.find(event => event.label === "Small bio")?.picture, bin.picture);
  assert.equal(projected.find(event => event.label === "Large bio")?.picture, category.picture);
  const reset = project({ ...config, overrides: [category, { ...bin, picture: undefined }] });
  assert.equal(reset.find(event => event.label === "Small bio")?.picture, category.picture);
});

test("picture overrides accept supported local images and reject external or escaped paths", () => {
  for (const picture of ["/local/bins/Glass.png", "/local/bins/Papier%20blau.JPG", "/local/żółty.webp"]) {
    assert.equal(validateConfig({ ...config, overrides: [{ type: "organic", picture }] }).overrides?.[0].picture, picture);
  }
  for (const picture of [
    "https://example.test/bin.png", "//example.test/bin.png", "/api/camera_proxy/bin.png",
    "data:image/png;base64,abc", "/local/../bin.png", "/local/%2E%2e/bin.png",
    "/local/bins%2fother.png", "/local/%252e%252e/bin.png", "/local/bin.svg",
    "/local/bins//bin.png", "/local/bin.png?x=1", "/local/bin.png#fragment",
  ]) {
    assert.throws(() => validateConfig({ ...config, overrides: [{ type: "organic", picture }] }), /local picture/);
  }
});

test("editor discovers complete bin names and suggests structured sources without losing saved choices", () => {
  const hass: HomeAssistant = { connection: {}, config: { time_zone: "UTC" }, callApi: async <T>() => [] as T,
    states: {
      "sensor.waste": entity,
      "sensor.empty": { entity_id: "sensor.empty", state: "ready", attributes: { upcoming: [] } },
      "sensor.temperature": { entity_id: "sensor.temperature", state: "20", attributes: {} },
      "calendar.waste": { entity_id: "calendar.waste", state: "off", attributes: {} },
    } };
  assert.deepEqual(availableBins(hass, config).map(e => e.label), ["Large bio", "Small bio"]);
  assert.deepEqual(suggestedSources(hass, config), ["sensor.waste", "sensor.empty", "calendar.waste"]);
  assert.ok(suggestedSources(hass, { ...config, entity: "sensor.temperature" }).includes("sensor.temperature"));
});

test("a calendar is matched only to a structured sensor on its own device", () => {
  const sensor = (id: string, upcoming: unknown) => ({ entity_id: id, state: "ok", attributes: { upcoming } });
  const hass: HomeAssistant = { connection: {}, config: { time_zone: "UTC" }, callApi: async <T>() => [] as T,
    states: {
      "calendar.home": { entity_id: "calendar.home", state: "off", attributes: {} },
      "calendar.cabin": { entity_id: "calendar.cabin", state: "off", attributes: {} },
      "sensor.home_paper": sensor("sensor.home_paper", [{ date: "2026-11-02", type: "Paper" }]),
      "sensor.home_all": sensor("sensor.home_all", [{ date: "2026-11-02", type: "Paper" }, { date: "2026-11-03", type: "Glass" }]),
      "sensor.home_raw": { entity_id: "sensor.home_raw", state: "ok", attributes: {} },
      "sensor.home_empty": sensor("sensor.home_empty", []),
      "sensor.home_down": { ...sensor("sensor.home_down", [{ date: "2026-11-02", type: "A" }, { date: "2026-11-02", type: "B" }, { date: "2026-11-02", type: "C" }]), state: "unavailable" },
      "sensor.other_all": sensor("sensor.other_all", [{ date: "2026-11-02", type: "Paper" }, { date: "2026-11-03", type: "Bio" }, { date: "2026-11-04", type: "Glass" }]),
    },
    entities: { "calendar.home": { device_id: "home" }, "sensor.home_paper": { device_id: "home" }, "sensor.home_all": { device_id: "home" },
      "sensor.home_raw": { device_id: "home" }, "sensor.home_empty": { device_id: "home" }, "sensor.home_down": { device_id: "home" }, "sensor.other_all": { device_id: "other" }, "calendar.cabin": { device_id: null } } };
  assert.deepEqual(calendarSensorSwaps(hass, { type: "x", entities: ["calendar.home", "calendar.cabin"] }), [{ calendar: "calendar.home", sensor: "sensor.home_all" }]);
  // A sensor already in use is not offered again.
  assert.deepEqual(calendarSensorSwaps(hass, { type: "x", entities: ["calendar.home", "sensor.home_all"] }), [{ calendar: "calendar.home", sensor: "sensor.home_paper" }]);
  assert.deepEqual(calendarSensorSwaps({ ...hass, entities: undefined }, { type: "x", entity: "calendar.home" }), []);
  // With device pages on, each sensor has its own device linked to the calendar's; unrelated devices stay out.
  const pages: HomeAssistant = { ...hass,
    entities: { "calendar.home": { device_id: "home" }, "sensor.home_all": { device_id: "home_all" }, "sensor.other_all": { device_id: "other_all" } },
    devices: { home: {}, home_all: { via_device_id: "home" }, other_all: { via_device_id: "other" } } };
  assert.deepEqual(calendarSensorSwaps(pages, { type: "x", entity: "calendar.home" }), [{ calendar: "calendar.home", sensor: "sensor.home_all" }]);
});

test("switching to the sensor carries only bin settings that match one sensor bin", () => {
  const hass: HomeAssistant = { connection: {}, config: { time_zone: "UTC" }, callApi: async <T>() => [] as T, states: {
    "sensor.home": { entity_id: "sensor.home", state: "ok", attributes: { upcoming: [
      { date: "2026-11-02", type: "Paper", type_id: "paper" }, { date: "2026-11-03", type: "Glass", type_id: "glass" }] } },
  } };
  const swapped = swapCalendarSource(hass, { type: "x", entity: "calendar.home", overrides: [
    { type: "Paper", source: "calendar.home", label: "Paper", color: "#0000ff" },
    { type: "Bio", source: "calendar.home", label: "Bio", hidden: true },
    { type: "Glass", source: "calendar.home", label: "Glass", name: "Bottles" },
    { type: "glass", source: "sensor.home", label: "Glass", color: "#00ff00" },
    { type: "organic", color: "#795548" },
  ] }, "calendar.home", "sensor.home");
  assert.deepEqual(swapped.entities, ["sensor.home"]);
  assert.equal(swapped.entity, undefined);
  assert.deepEqual(swapped.overrides, [
    { type: "paper", source: "sensor.home", label: "Paper", color: "#0000ff" },
    // No sensor bin by that name, or the sensor bin has its own settings: left for review.
    { type: "Bio", source: "calendar.home", label: "Bio", hidden: true },
    { type: "Glass", source: "calendar.home", label: "Glass", name: "Bottles" },
    { type: "glass", source: "sensor.home", label: "Glass", color: "#00ff00" },
    { type: "organic", color: "#795548" },
  ]);
});

test("bin controls inherit broader settings and can reveal a category-hidden bin", () => {
  const category = { type: "organic", hidden: true, name: "Bio", color: "#111111" };
  const bin = { type: "organic", source: "sensor.waste", label: "Small bio" };
  assert.equal(overrideInheritance(bin, [category, bin])?.hidden, true);
  assert.equal(overrideInheritance(bin, [category, bin])?.name, "Bio");
  const visible = project({ ...config, overrides: [category, { ...bin, hidden: false }] });
  assert.equal(visible.length, 1);
  assert.equal(visible[0].color, "#111111");
});

test("category reset never inherits a child bin's color or a different source's settings", () => {
  const category = { type: "organic", color: "#111111" };
  const child = { type: "organic", source: "sensor.waste", label: "Large bio", color: "#222222" };
  assert.equal(overrideInheritance(category, [category, child]), undefined);
  const reset = project({ ...config, overrides: [{ ...category, color: undefined }, child] });
  assert.equal(reset.find(e => e.label === "Large bio")?.color, "#222222");
  assert.equal(reset.find(e => e.label === "Small bio")?.color, "#123456");
  assert.equal(overrideInheritance({ type: "organic", label: "Small bio" }, [
    { type: "organic", source: "sensor.other", color: "#333333" },
  ]), undefined);
});

test("new override scope and management settings reject invalid configuration", () => {
  assert.throws(() => validateConfig({ ...config, overrides: [{ type: "organic", source: "https://example.com" }] }));
  assert.throws(() => validateConfig({ ...config, overrides: [{ type: "organic", label: " " }] }));
  assert.throws(() => validateConfig({ ...config, show_manage_bins: "true" as unknown as boolean }));
});

test("overview next dates preserve distinct bins and sources even after identical aliases", () => {
  const projected = projectEvents([
    ...events, { ...events[0], date: "2026-10-20" }, { ...events[0], sourceId: "sensor.other" },
  ], { ...config, overrides: [{ type: "organic", name: "Bio" }] }, "2026-10-01", "2026-11-01");
  const bins = nextBins(projected);
  assert.equal(bins.length, 3);
  assert.equal(new Set(bins.map(binKey)).size, 3);
  assert.ok(bins.every(b => b.label === "Bio" && b.date === "2026-10-12"));
  assert.equal(bins.find(b => b.originalLabel === "Small bio" && b.sourceId === "sensor.waste")?.color, "#123456");
  assert.equal(projected.filter(e => binKey(e) === binKey(bins[0])).length, bins[0].originalLabel === "Small bio" && bins[0].sourceId === "sensor.waste" ? 2 : 1);
});

test("calendar choices use selected raw records so hidden bins remain editable", () => {
  const hass: HomeAssistant = { connection: {}, config: { time_zone: "UTC" }, callApi: async <T>() => [] as T, states: { "sensor.waste": entity } };
  const calendar = { sourceId: "calendar.waste", entityId: "calendar.waste", label: "Glass, bottles", date: "2026-10-12" };
  const selected = { ...config, entity: undefined, entities: ["sensor.waste", "calendar.waste"], overrides: [{ type: calendar.label, hidden: true }] };
  assert.equal(projectEvents([calendar], selected, "2026-10-01", "2026-11-01").length, 0);
  assert.equal(availableBins(hass, selected, [calendar, calendar, { ...calendar, sourceId: "calendar.other" }]).length, 3);
  assert.deepEqual(availableBins(hass, { ...config, entity: "calendar.waste" }, [calendar]), [calendar]);
});

test("appearance options accept supported values and preserve existing card defaults", () => {
  assert.equal(validateConfig(config).layout, "compact");
  assert.equal(validateConfig(config).appearance, undefined);
  assert.equal(validateConfig(config).density, undefined);
  assert.equal(validateConfig({ ...config, layout: "overview", appearance: "modern", density: "compact", show_source: true }).layout, "overview");
  assert.throws(() => validateConfig({ ...config, appearance: "glass" as never }));
  assert.throws(() => validateConfig({ ...config, density: "tiny" as never }));
  assert.throws(() => validateConfig({ ...config, show_source: "yes" as never }));
});

test("the selected locale orders equal-date bins, editor inventory, and aliased display records", () => {
  const records = sensorEvents({ ...entity, attributes: { upcoming: [
    { date: "2026-10-12", type: "Żaba" }, { date: "2026-10-12", type: "Zebra" },
  ] } }).events;
  assert.deepEqual(nextBins(records, "pl").map(e => e.label), ["Zebra", "Żaba"]);
  assert.deepEqual(nextBins(records, "en").map(e => e.label), ["Żaba", "Zebra"]);
  const hass: HomeAssistant = { connection: {}, config: { time_zone: "UTC" }, language: "pl", callApi: async <T>() => [] as T,
    states: { "sensor.waste": { ...entity, attributes: { upcoming: records.map(e => ({ date: e.date, type: e.label })) } } } };
  assert.deepEqual(availableBins(hass, config).map(e => e.label), ["Zebra", "Żaba"]);
  assert.deepEqual(availableBins(hass, { ...config, locale: "en" }).map(e => e.label), ["Żaba", "Zebra"]);
  const aliased = projectEvents(events, { ...config, overrides: [{ type: "organic", label: "Small bio", name: "Zebra" },
    { type: "organic", label: "Large bio", name: "Żaba" }] }, "2026-10-01", "2026-11-01");
  assert.deepEqual([...aliased].sort(collectionOrder("pl")).map(e => e.label), ["Zebra", "Żaba"]);
  assert.deepEqual([...aliased, { ...aliased[1], date: "2026-10-11" }].sort(collectionOrder("pl")).map(e => e.date), ["2026-10-11", "2026-10-12", "2026-10-12"]);
  assert.equal(new Set(aliased.map(binKey)).size, 2);
});

test("duplicate selected source names retain IDs while unique or unselected names stay concise", () => {
  const sources = ["sensor.waste", "calendar.other"];
  const hass: HomeAssistant = { connection: {}, config: { time_zone: "UTC" }, callApi: async <T>() => [] as T, states: {
    "sensor.waste": { ...entity, attributes: { friendly_name: "Garden" } },
    "calendar.other": { entity_id: "calendar.other", state: "off", attributes: { friendly_name: " Garden " } },
  } };
  assert.equal(sourceName(hass, sources[0], sources), "Garden · sensor.waste");
  assert.equal(sourceName(hass, sources[1], sources), "Garden · calendar.other");
  assert.equal(sourceName(hass, sources[0], [sources[0]]), "Garden");
  hass.states[sources[1]].attributes.friendly_name = "Second address";
  assert.equal(sourceName(hass, sources[0], sources), "Garden");
  assert.equal(sourceName(hass, sources[1], sources), "Second address");
  assert.equal(sourceName(undefined, sources[0], sources), sources[0]);
});
