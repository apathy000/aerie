# AERIE baseline layout audit

Production Chromium at 1440, 1280, 1024, 768, 390 and 360 px. Full-page screenshots are in `before/` (168 total). All inspected pages have one h1, no horizontal overflow, and no broken images. No application console errors appeared on normal routes. The nonexistent route returned 404 with the browser's expected failed-resource message.

| Route and viewport | Issue | Proposed fix |
| --- | --- | --- |
| `/`, all | Chapter controls sit at the far left, use number-only 38 px chips and an unclear label. On mobile the step name disappears. | Put a Build button and 44 px labeled step cluster under the model; add still-image and reduced-motion behavior. |
| `/`, all | Selected work numbering runs 01, 05, 03. | Use three consecutive projects with ascending numbers. |
| `/`, 768–1440 | Second card has an arbitrary top offset; third floats in a narrow center column with large empty sides. | Rebalance the editorial grid and remove the offset. |
| `/`, 768–1440 | Studio intro leaves its left column almost empty. | Put eyebrow and heading left, copy and link right. |
| `/` and `/projects`, 360–1024 | Full concept status wraps in card eyebrows. | Show the number and discipline on cards; retain full status in details. |
| `/projects`, all | Four narrow rail cards and an unnecessary view toggle and rail controls make browsing cramped. | Default to a spacious grid and keep filters. |
| `/contact`, all | Header and footer both repeat the page's own project CTA. The standard form opens by default below the layout and its anchor does not open it. | Hide contact CTA instances, collapse the details, align it under the form column, and wire the anchor. |
| `/process` and `/services`, all | Discovery and Concept development share a bright blue-sky image outside the palette. | Use an existing muted editorial asset. |
| `/projects`, all | The Still House/Casa Forma and Horizon Retreat/Terra Residence repeat covers. | Reassign cover and supporting images in collection data. |
| `/`, `/projects` and `/services`, desktop | Generic apartment and bright urban courtyard photos interrupt the calmer image palette. | Favor the existing stair/monolith/retreat images for prominent covers and tone the remaining courtyard/interior references. |
| Unknown URL, all | Default Next.js 404 has no AERIE shell. There is no branded error boundary. | Add studio-language 404 and error pages. |
| `/`, all | Concrete swatch is mostly obscured. | Reduce overlap and adjust card positions. |
| Studio CSS, all | Several selectors are unused. | Remove only selectors confirmed unused outside the stylesheet. |
| All studio routes, all | Text links and footer/header brand links are often 21–29 px high; desktop Studio nav link is 43 px wide. | Increase interactive hit areas to at least 44 px without changing the visual language. |
| `/process`, all | Stage number jump links are below 44 px. | Enlarge jump targets. |
| Several project details, 360–390 | Full status eyebrow wraps. | Give the detail eyebrow room or use a compact responsive size; keep full wording. |
| `/`, desktop | Keyboard order reaches the chapter chips before the hero links and Menu before the visually earlier header CTA. | Align DOM order with visual order while preserving routes and navigation links. |
