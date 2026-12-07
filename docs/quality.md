# Card quality qualification

Waste Pickup Planner targets the Evotec Platinum card standard below.
Qualification is incomplete. This is a self-assessed card standard, separate
from Home Assistant's Integration Quality Scale and official integration ratings.

A release qualifies only when every applicable row has reproducible evidence for
that release's source and shipped JavaScript. A passing unit suite or attractive
preview alone does not qualify it. Record the commit, artifact SHA-256, HA version,
browser version, viewport, scenario, result, and any remaining limitation with
each qualification run. Revalidate affected evidence after source, dependency,
build, or supported HA changes.

## Acceptance ledger

| Area | Required evidence | Current evidence and remaining work |
| --- | --- | --- |
| Data contracts | Preserve complete labels, source identity, all-day dates, home timezone, overrides, and provider timestamps. Exercise malformed and bounded inputs. | `tests/schedule.test.ts` covers the core contracts. Expand malformed calendar and sensor boundary cases where they affect displayed status. |
| Availability | Distinguish loading, empty, unavailable, and stale results. Retain last-known data only for the same connection and source configuration. | Controller tests cover outages, recovery, connection/timezone changes, and pending-response fencing. The current packaged-browser matrix checks localized empty, unavailable and stale messages in all four layouts. The complete installed-host transition matrix remains open. |
| Resource lifetime | Repeated attachment/removal and editor changes release timers/listeners, suppress obsolete results, and keep request volume bounded. | Calendar-cache tests cover shared requests, expiry, revalidation, and pressure. The packaged-browser check below covers repeated attachment/removal, timer/listener release, pending-response fencing, and reopening. Heap retention and installed-HA lifecycle measurements remain open. |
| Types | Strict checking of every production TypeScript module. | `npm run check` uses `strict: true` and includes all `src/**/*.ts`. Dependency declaration checking is skipped; this is not a claim about third-party type quality. |
| Tests | Meaningful unit coverage of data contracts plus browser coverage of components and editors. Report the measured denominator. | The Node suite exercises seven data/localization modules. It does not import components, editors, presentation, or styles, so its coverage percentage is not whole-product coverage. |
| Accessibility | Keyboard-only activation, dialog focus containment and restoration, Escape dismissal, accessible names, readable contrast, zoom/reflow, and non-color status cues. | Automated packaged-preview and HA 2026.10.1 checks cover Enter activation, enabled-control Tab/Shift+Tab navigation, both dialog pages across 125 collections, visible header focus and first collection, and Escape opener restoration. Selected text contrast is measured below. A maintained browser CI gate, the full contrast/zoom matrix, other browser engines and assistive-technology checks remain open. |
| Responsive layout | Compact, hero, schedule, badge, and dialog at narrow/wide widths and short landscape height; complete long labels and overflow navigation. | The packaged preview covers 36 viewport/language/state combinations and inspected long-label/theme captures. Native HA checks cover card/badge dialogs at all three viewport sizes and visual editors at desktop/narrow widths. The complete native layout/theme matrix remains open. |
| Themes and localization | Light, dark, and custom themes; Dutch/English/German/Polish labels; dates independent of viewer timezone; no untranslated user-facing errors in supported languages. | Date tests cover home timezone, DST, and localized provider timestamps. Source failures use translated reasons rather than upstream error text. Preview checks cover an existing error switching from English to Polish, narrow dark cards and a wide light dialog. Full theme/localization and installed-HA checks remain open. |
| Configuration | YAML and visual editors round-trip supported options, preserve unknown supported values, reject unsafe input, and report actionable errors. | Config validation has focused tests. Actual HA 2026.10.1 card and badge editors save and reopen title edits while preserving selected entity/type/layout and implicit defaults. The complete option/invalid-input interaction matrix remains open. |
| Privacy and security | No provider credentials, external artwork requests, template execution, or unsafe navigation; bounded source inputs and no sensitive diagnostic leakage. | Adapters and config validation constrain inputs; the bundle includes artwork. Browser network inspection and dependency/artifact audit remain open. |
| Compatibility | Verify the declared minimum HA version, current stable HA, and supported desktop/mobile browser engines. Record beta results separately. | `hacs.json` declares HA 2026.9.1. Installed-host and cross-browser qualification remain open. |
| Delivery | Build from the lockfile, keep the committed HACS resource identical to source output, verify the packed payload, and install the actual release artifact. | CI runs tests, type checking, packing, and a generated-resource diff check. Published-artifact installation and upgrade proof remain open. |
| Upgrade safety | Upgrade from the previous release without losing card/badge configuration, source identity, customizations, or editor behavior. | Requires an installed HA dashboard and released artifacts; source checks do not establish this. |
| Performance | Record bundle size, cold/warm rendering time, request counts, update behavior, and retained resources for representative schedules and multiple instances. | Shared calendar reads and input limits have tests. Establish measured browser budgets before enforcing them. |
| Documentation | Accurate install, configuration, source contracts, availability behavior, limitations, and support information. | README and design/API docs describe current behavior. Check instructions against the qualified release and installed HA host. |

## Reproduce source and artifact checks

Use Node.js 24, matching CI:

```sh
npm ci
npm test
npm run check
npm run pack
git diff --exit-code -- waste-pickup-planner-card.js
```

The final command catches source changes that were not reflected in the committed
resource used by HACS. Rebuild and commit that resource with its source changes.
The `release/` folder is disposable packer output, not evidence of publication.

For a data-module coverage report without additional tooling:

```sh
node --experimental-strip-types --experimental-test-coverage --test tests/*.test.ts
```

Do not describe this report as coverage of the whole card. Rendered components
and editors need real browser tests; mocks of Lit or HA custom elements cannot
establish compatibility with Home Assistant.

## Browser qualification matrix

Run `npm run preview` for synthetic fixtures. Check compact, hero, schedule, and
badge in each relevant combination:

- 360-pixel narrow view, 1280-pixel desktop view, and short landscape; 200% zoom.
- Available, empty, unavailable, stale, long labels, and Polish fixtures.
- Light, dark, and custom theme; focus indicators and readable warning text.
- Keyboard open, Tab/Shift+Tab within the dialog, Escape, close button, and focus
  restoration. Exercise pagination with more than 100 collections.
- Repeated attach/detach, pending calendar responses, source replacement, and
  connection/timezone changes; verify no duplicate timers or stale publication.
- HA visual editors, dashboard sections, badge placement, more-info, and local
  navigation against the actual HA host.

The preview's **125 collections** fixture exercises bin pages and both dialog pages. The first
page contains collections 001–100 and the second contains 101–125. Use the
independent language selector to inspect each state in Dutch, English and Polish.

### Measured preview text contrast

The stale notice and action use the theme's primary text color. A warning-colored
border supplements the notice text, and hover adds a translucent text-color tint
over the card background. This avoids a fixed light hover background in dark themes.

Browser-computed colors in the supplied preview themes give these ratios:

| Preview theme | Stale notice | Hovered action | Secondary and error text |
| --- | ---: | ---: | ---: |
| Dark | 12.95:1 | 10.44:1 | 6.52:1 |
| Light | 14.58:1 | 12.55:1 | 5.15:1 |
| Custom | 10.83:1 | 8.67:1 | 6.57:1 |

These measurements use the rendered foreground/background colors and composite
the 8% hover tint over the card background before calculating relative luminance.
All measured pairs exceed the [4.5:1 minimum for normal text](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
They do not qualify other text, focus indicators, arbitrary user themes, or the HA
host. Recheck affected pairs when theme colors or styles change.

Inspect screenshots and browser errors as well as assertions. Keep reusable
browser installation and session management in HtmlTinkerX; keep card-specific
fixtures and assertions here. Preview results must remain distinct from tests of
the real HA frontend and from installation of the published artifact.


## Packaged-browser lifecycle evidence

On source `129b010cd1c54ea1b7ac01d487f62523b0764ba6`, the committed resource
with SHA-256 `B285C075390CFD15A0F28432C979BC0229D81681DCF7B79AA692B642BB90DAC1`
passed the following synthetic checks in Chromium 154 on Windows at 1280 × 720.
The browser loaded the JavaScript resource through the loopback preview server.

| Scenario | Observed result |
| --- | --- |
| Reattach the same card 20 times, then repeat for the badge | All 40 attachments render the synthetic schedule. Each attachment owns one interval and one document visibility listener; both measured counts return to zero after each removal. |
| Card and badge share a pending calendar read, then both are removed | One calendar API call is made. Completing the response leaves both detached rendered trees unchanged. |
| Reattach both instances after that response completes | Both render the returned collection, reusing the shared response; the API call count remains one. |
| Inspect the restored preview and browser log | Hero, compact, schedule, and badge remain rendered; no browser warnings or errors are reported. |

For the resource check, instrument interval creation/removal and document
`visibilitychange` registration/removal before attaching the test instances.
Await each component's render completion between attachment and removal. Restore
the original browser functions and remove the test instances when finished.
For the pending-read check, give the card and badge the same synthetic HA connection
and unresolved calendar response; resolve it after removal, then reattach both.

These observations cover the measured timer/listener ownership and rendered result
of the shipped bundle. They do not measure garbage collection or total retained
heap, prove cancellation of HA's shared HTTP transport, or qualify installed HA,
other browser engines, editor changes, or an upgrade from a published release.

## Keyboard focus qualification

On 18 October 2026, the built resource with SHA-256
`314BF2DE817D5E27DD90E9A9542E15CD4351B4D760AEFA67A319CEDDE3A85D17`
passed automated checks in Chrome 155.0.8059.80 on Windows. The disposable
qualification runner used the published HtmlTinkerX 3.0.5 browser owner.

- A dialog containing only its Close button keeps focus on that button through
  Tab and Shift+Tab. Escape returns focus to the card's opening control.
- The card and badge's 125-collection dialogs wrap focus between enabled controls.
  Changing pages starts at the first collection and focuses the visible Close
  button in the header. Both page transitions were checked at 1280 × 900,
  360 × 800 and 760 × 360: the dialog scroll position is zero and the first
  collection and focused control remain visible. Escape restores the opener.
- All four card layouts show the expected English and Polish messages for empty,
  unavailable and stale schedules. The 36-state matrix combines those languages
  with six schedule fixtures at 1280 × 900, 360 × 800 and 760 × 360. No state
  overflows the page horizontally. Desktop focus, narrow long-label, short
  landscape, light-theme and custom-theme screenshots were also inspected.
- Twenty attachment/removal cycles each for the card and badge leave no measured
  intervals or document visibility listeners after removal. Each attached
  instance owns one of each. This does not measure garbage collection or heap
  retention.
- The browser reported no errors. Its observed requests were confined to the
  local preview and its two JavaScript resources.

The same resource was served by an isolated HA 2026.10.1 instance with a synthetic
125-collection storage dashboard. All twelve card/badge page transitions across
the three viewport sizes preserve the first collection, visible Close focus,
enabled-control navigation and Escape restoration in the actual HA frontend.
The ordinary card and badge visual editors save and reopen title edits without
changing source/type/layout or materializing implicit defaults. Card editing uses
the normal pointer control; badge editing covers keyboard activation and the
normal hover-and-click control. Desktop and narrow editor captures were inspected.
These native checks use English and the default light theme and report no browser
errors; they do not qualify the complete editor-option or native theme matrix.

The keyboard fix uses the same dialog implementation for cards and badges.
These observations qualify the stated packaged-preview and synthetic HA host
contracts. Minimum-version checks, other browser engines, zoom/assistive-technology
coverage, published-artifact upgrades and retained-heap measurements remain
separate acceptance work. Browser checks are not yet a maintained CI gate.

### Requalification after the layout changes

On 29 October 2026, the rebuilt resource with SHA-256
`3332e453230c8429b5d7ebed570f757b45bd8789c35ef824b32232a610b7dcb1`
passed the same 36-state packaged-preview matrix in Chromium 156.0.8078.48
and WebKit 26.6. Each engine checked twelve card/badge page transitions,
enabled-control focus wrapping, Escape restoration and forty attachment/removal
cycles, with no browser errors or external preview requests. Light/dark native
controls, long labels and narrow dialog captures were inspected.

The same resource passed all twelve keyboard page transitions in an isolated
HA 2026.10.1 frontend using a synthetic 125-collection storage dashboard at
1280 × 900, 360 × 800 and 760 × 360. The focused Close control and first
collection remain visible when either page opens; disabled page controls are
skipped and Escape restores the opener. Native card and badge captures were
inspected and the browser reported no errors. All 54 unit tests, strict
TypeScript checking and release packing also pass. This refresh covers the
keyboard fixes on the later layouts; it does not extend the older editor,
published-upgrade, retained-heap or assistive-technology evidence.

## Native Home Assistant bin controls

The resource with SHA-256 `D83ECFE81E273BE1B1068C4ABD8942B5D5A4EB6A4D2B864BB7613DA1F7E2AB9F`
was exercised in an isolated Home Assistant 2026.9.4 instance with synthetic data.
The checks covered the actual visual editor and card, at a 1270 × 720 desktop
viewport and a 390 × 844 mobile viewport, with light and dark host themes.

- Two differently named bins sharing one category and collection date remain visible.
- Selecting one named bin creates an override scoped to its source and original name.
- Adding the first bin resets the picker, allowing the next bin to be selected directly.
- Color and display-name changes update the preview; hiding one bin leaves the other visible.
- Resetting the local color restores integration color without removing the display name.
- Per-bin visibility reflects inherited category settings; a local choice can reveal a hidden bin.
- Category color reset preserves each bin's integration fallback and reports differing colors.
- The source selector offers structured sensors and calendars, excluding ordinary date-keyed sensors.
- The Manage bins action opens the native Waste Collection Schedule integration page.
- Changing a shared bin color in the integration prototype updates the combined sensor and card.
- The badge uses the same bin controls and removes hidden collections from its preview.

The final remediation was checked in the dark desktop/mobile editor, and the
browser reported no errors or warnings during those interactions. Light-theme
checks preceded the inheritance/picker fixes; the final three screenshots below
show the corrected bundle in the dark theme.

[Desktop editor](../assets/bin-editor.jpg), [mobile editor](../assets/bin-editor-mobile.jpg),
and [dark overview](../assets/bin-overview-dark.jpg) show those synthetic states.
The integration controls were tested against its local v3 prototype; they do not
establish upstream acceptance or installation of the released card through HACS.

## Overview and simplified editor

The resource with SHA-256 `6612E16DBBC20F3A4C87D1D3A32D795B3AEF4783A2D7FCE7474770A80F5BB661`
was exercised in an isolated Home Assistant 2026.9.4 instance with synthetic sensors
and a calendar. Native checks covered English/light and Polish/dark interfaces,
1270 × 720 and 1440 × 1000 desktop views, and 390 × 844 and 320 × 568 mobile views.

- The bin overview preserves separate source/bin identities after display-name changes.
- Selecting a bin filters the upcoming list and schedule dialog; Escape closes the dialog.
- Identical labels from two addresses have source subtitles and independent filters.
- Sensor and calendar bins appear in the ordinary editor. Hidden bins remain editable.
- Local color reset restores source metadata; a calendar without a color stays neutral.
- Only one bin editing panel opens at a time. Saved name and scope survive reopening.
- Editing the title preserves implicit appearance defaults rather than saving unrelated fields.
- Native, Modern, and Minimal cards render alongside the existing compact card and badge.
- The badge retains native content sizing for long labels and unavailable sources.
- Bin editing buttons announce the visible alias and source in English and Polish.

[Native overview](../assets/overview-native-dark.png),
[desktop editor](../assets/overview-editor.png), and
[mobile editor](../assets/overview-editor-mobile.png) show the actual HA frontend.
The standalone preview additionally covered 125-bin pagination, long labels,
localized stale/unavailable states, and an 844 × 390 landscape viewport. A fresh
native source-details smoke check and the final preview reported no browser errors.
Two earlier native-editor console entries contained opaque HA objects, without
an actionable stack trace; these are not evidence of an error-free entire session.

This is candidate-bundle proof, not a published release, a HACS installation,
or a complete qualification of arbitrary themes, browser engines, heap retention,
and assistive technology. The overview discovers bins in supplied records within
the configured range; it does not establish a permanent physical-bin inventory.

The editor remediation resource with SHA-256
`71C7F467539B376DC9F758EAFBBE24BCD6E67FAE043100455B17842BCB252A8C`
was checked in the same HA version with a fresh synthetic lab and dark desktop
interface. Density edits save only the selected setting; switching to Overview
retains automatic artwork. Appearance edits followed by removing a second source
retain automatic source labels. An explicit artwork preference survives layout
changes, and the saved overview preserves the legacy single-entity configuration.
Category-hidden bins revealed by a local choice display Customized while other
hidden bins remain absent from the card. Arabic locale checks cover both pages
of a 125-bin inventory and the schedule day numeral. The final session reported
no browser errors. Type checking, 38 contract tests, and release packing pass;
a bounded closure review found no remaining actionable issue in these paths.

The Sections sizing resource with SHA-256
`E9B871478F2900271E5D703D06D086D896BEE5C05C285181BDD0FCD97C820C35`
was checked in native HA 2026.9.4 at 1270 × 720. Implicit and explicit compact
cards occupy the same 459 px section width as hero, schedule, and overview cards.
A saved six-column choice remains 225.5 px wide; the badge retains its measured
147.74 × 51.72 px size. This preserves the established 12-column default while
respecting user sizes. The final browser session reported no errors, and an
owner-level sizing review found no remaining actionable issue in the affected
Sections, Masonry sizing, or badge containment contracts. Final native replay
covers Sections; existing Masonry size estimates are unchanged.

The collection display resource with SHA-256
`42D64C527198F1D020A460652A3A61DFC8695A20C59E20B18AD71877B0D5471D`
was checked in native HA 2026.9.4 at 1270 × 720 and 320 × 568. Category aliases
that make individual choices collide retain the original bin name: Bio · Small bio
and Bio · Large bio remain separate filters and editor controls. Hiding Small bio
saves its original label and selected source; the other bin remains visible.
Duplicate source names also include the selected entity ID, with narrow labels
wrapping inside the controls. A source-specific filter and native entity details
target the original entity. A single selected source retains its concise name.

The preceding locale resource, SHA-256
`9493BDB99A58EA6F96C05FD1C063C183C357A5F6761092D106534863CCCAAC9D`,
was checked at 1270 × 720, 390 × 844, and 320 × 568. Polish orders Zebra before
Żaba; English orders Żaba before Zebra. Overview, editor, and schedule-dialog
ordering follow the active locale. Source labels, filtering, and identity paths
received an owner-level review, followed by targeted confirmation of the alias
correction. Type checking, 41 contract tests, and release packing pass. These
native sessions logged opaque HA frontend objects without actionable stacks;
they do not establish an error-free session.

The bin-choice resource with SHA-256
`D4CDE17534A70D7E8EC5BE51559B7EA78B52B0C383338AF777CFE06C6314BF82`
was checked in native HA 2026.9.4 at 1270 × 720 and 320 × 568. Two supplied
type IDs with the same provider label remain distinguishable as Bio · food and
Bio · garden in overview filters and editing controls. Aliases retain those
qualifiers. Current records and saved missing-bin overrides share one editor
naming inventory, so partial schedule availability also preserves distinct
choices and panel names. Hiding a missing garden bin retains its original type,
source, and provider label in the saved configuration. An owner-level naming
review and targeted confirmation found no remaining actionable issue in these
paths. Type checking, 42 contract tests, and release packing pass. These native
sessions include opaque HA frontend console objects without actionable stacks;
they do not establish an error-free entire session.
