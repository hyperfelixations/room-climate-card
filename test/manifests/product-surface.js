"use strict";

// The product surface, written out by hand. Every list below is what the Room Climate Card
// is supposed to support, stated independently of the code — nothing here is imported from
// src/. A test iterating Object.keys(TRANSLATIONS) proves self-consistency, not that the
// card supports Ukrainian: a forgotten language leaves the expectation the moment it leaves
// the product. This file is the expectation; product-surface.test.js compares the two.
// Generic matrices import from here; a curated subset (narrow-width-overflow.spec.js picks
// five typographically extreme languages) stays local and says so.

// The eighteen languages the card ships translations for. English is the reference every
// other language is key-checked against.
const LANGUAGES = ["en", "de", "nl", "fr", "it", "es", "ru", "pl", "uk", "ko", "ja", "zh", "nb", "sv", "lv", "hu", "ca", "da"];
const DEFAULT_LANGUAGE = "en";

// What the card can measure, in the order the card offers it, with the units each one
// accepts. `canonicalUnit` is the unit the card computes in; the others are converted on the
// way in. `physicalRange` is the span of possible readings in the canonical unit, both ends
// included (null: unbounded).
const METRICS = {
  temperature: { deviceClass: "temperature", canonicalUnit: "°C", unitProfiles: ["celsius", "fahrenheit", "kelvin"], physicalRange: { min: -273.15, max: null } },
  humidity: { deviceClass: "humidity", canonicalUnit: "%", unitProfiles: ["percent"], physicalRange: { min: 0, max: 100 } },
  co2: { deviceClass: "carbon_dioxide", canonicalUnit: "ppm", unitProfiles: ["ppm"], physicalRange: { min: 0, max: null } },
  pm25: { deviceClass: "pm25", canonicalUnit: "µg/m³", unitProfiles: ["microgram_per_m3"], physicalRange: { min: 0, max: null } },
  pm1: { deviceClass: "pm1", canonicalUnit: "µg/m³", unitProfiles: ["microgram_per_m3"], physicalRange: { min: 0, max: null } },
  pm4: { deviceClass: "pm4", canonicalUnit: "µg/m³", unitProfiles: ["microgram_per_m3"], physicalRange: { min: 0, max: null } },
  pm10: { deviceClass: "pm10", canonicalUnit: "µg/m³", unitProfiles: ["microgram_per_m3"], physicalRange: { min: 0, max: null } },
  co: { deviceClass: "carbon_monoxide", canonicalUnit: "mg/m³", unitProfiles: ["milligram_per_m3", "microgram_per_m3", "ppm", "ppb"], physicalRange: { min: 0, max: null } },
};
const METRIC_KINDS = Object.keys(METRICS);

// The views, in the order they appear on screen and therefore in the carousel. The order
// is part of the surface: it decides auto-slide direction and keyboard traversal.
const VIEWS = ["range", "range_scale", "scale", "extremes"];

// Every word that reaches a palette, aliases included. `protan-deutan`, `protan`, `deutan`
// and `tritan` all resolve to the one colour-vision palette.
const PALETTE_KEYS = ["pastel", "vivid", "color-vision", "protan-deutan", "protan", "deutan", "tritan", "signal"];
const SHIPPED_PALETTE_IDS = ["pastel", "vivid", "color-vision", "signal"];
const DEFAULT_PALETTE_ID = "pastel";

// The zones a classification can land in. `invalid` is not a point on the ramp — it is the
// absence of one.
const CLASSIFICATION_ZONES = ["optimal", "comfort", "outside", "invalid"];

// Public YAML shapes, independent of the normalizers: the generator consumes them and the
// architecture suite blocks a second complete copy.
const TOP_LEVEL_CONFIG_KEYS = [
  "entity", "rooms", "range_entity", "trend_entity", "classification", "palette",
  "title", "subtitle", "entity_label", "icon", "accent_line", "size", "decimals", "language",
  "number_format", "time_format", "time_zone", "room_sort",
  "room_label", "show", "room_columns", "room_rows",
  "auto_slide", "swipe", "rotation_seconds", "slide_seconds",
  "tap_action", "hold_action", "views", "start_view",
];

// Older spellings the card no longer applies but still recognizes and names with their
// replacement, by place: a top-level key, or `<view>.<option>` with the values retired.
const REMOVED_SPELLINGS = {
  show_rooms: "show.rooms",
  unavailable_values: "show.unavailable_rooms",
  hide_footer: "views[].options.show_footer",
  "scale.footer": "show_footer",
  "range_scale.footer: false": "show_footer",
};

// Which parts the card draws: all switches except `rooms`, whose default third answer (auto) is not a boolean.
const SHOW_KEYS = {
  accent_line: "bool",
  icon: "bool",
  title: "bool",
  subtitle: "bool",
  entity_label: "bool",
  pill: "bool",
  warnings: "bool",
  panel: "bool",
  rooms: ["auto", true, false],
  unavailable_rooms: "bool",
};
const ROOM_KEYS = ["entity", "name", "short", "tap_action", "hold_action"];
const VIEW_ENTRY_KEYS = ["type", "enabled", "options"];
const VIEW_OPTIONS = {
  range: { show_time: "bool" },
  range_scale: {
    show_comfort_band: "bool",
    show_optimal_band: "bool",
    show_footer: "bool",
    // Two questions, two keys: show_footer says whether, footer says which form.
    footer: ["compact", "detailed"],
  },
  scale: { show_comfort_band: "bool", show_optimal_band: "bool", show_footer: "bool", markers: ["average", "extremes", "all"] },
  extremes: { show_value: "bool" },
};
// The values number_format, time_format and time_zone accept: auto, then Home Assistant's profile values.
const PROFILE_FORMATS = {
  number_format: ["auto", "language", "system", "comma_decimal", "decimal_comma", "quote_decimal", "space_comma", "none"],
  time_format: ["auto", "language", "system", "12", "24"],
  time_zone: ["auto", "local", "server"],
};
const ACTION_TYPES = ["more-info", "toggle", "perform-action", "navigate", "url", "assist", "none"];
const CUSTOM_CLASSIFICATION_KEYS = ["source", "unit", "comparison", "bands", "scale", "tiers", "valid_range", "icons"];

module.exports = {
  LANGUAGES,
  DEFAULT_LANGUAGE,
  METRICS,
  METRIC_KINDS,
  VIEWS,
  PALETTE_KEYS,
  SHIPPED_PALETTE_IDS,
  DEFAULT_PALETTE_ID,
  CLASSIFICATION_ZONES,
  TOP_LEVEL_CONFIG_KEYS,
  REMOVED_SPELLINGS,
  SHOW_KEYS,
  ROOM_KEYS,
  VIEW_ENTRY_KEYS,
  VIEW_OPTIONS,
  PROFILE_FORMATS,
  ACTION_TYPES,
  CUSTOM_CLASSIFICATION_KEYS,
};
