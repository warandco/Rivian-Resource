# Rivian Resource: Trailhead design system

## 1. Visual Theme & Atmosphere
An owner's field guide to buying and living with a Rivian. The look borrows from park trailheads: a routed-wood sign, a forest-green band, and a dashed trail line that maps the buyer's journey (choose, demo drive, order, delivery, first week). Real owner photography (Scott's R1S in the pines) carries the emotion; the interface stays plain and ruled, like an inspection sheet on a clipboard.

## 2. Color Palette & Roles
- **Forest** (`#1E3B2F`): nav bar, page-header bands, section rules, primary buttons
- **Forest 2** (`#2A4B3D`): button hover
- **Sign brown** (`#34383A`): trailhead sign panels and the referral sign only
- **Sign edge** (`#24282A`): inset border of sign panels
- **Sign lettering** (`#F1EEE6`): text on forest and on sign brown
- **Stone** (`#F3F3F0`): page background
- **Ink** (`#20231F`): body text and headings on light backgrounds
- **Ink 2** (`#4A5049`): secondary text
- **Moss** (`#2E6B4F`): links, checkmarks, small accents on light backgrounds
- **Action tint** (`#E1E8DF`): one full-width band per page, behind the things visitors do (referral code, VIN check)
- **Trail lettering** (`#E3AE55`): amber text on forest only
- **Trail amber** (`#C98B2B`): the trail line, active nav underline, focus ring, critical markers. Never a fill for large areas.
- **Rule** (`#D9DCD6`): hairline dividers

## 3. Typography Rules
- **Display**: Overpass (self-hosted, 400/700/800; based on Highway Gothic road-sign lettering). Headings, sign text, section titles, step numbers.
- **Text/UI**: Schibsted Grotesk (self-hosted, 400/600/800). Body, buttons, forms, navigation.
- Hero 66px/800, page title 42px/800, section title 24 to 27px/800, body 16.5 to 17px/400, small 14px.
- Sentence case everywhere. No all-caps labels, no tracked-out eyebrows, no highlighted words in headlines.

## 4. Component Stylings
- **Buttons**: 4px radius. Primary is forest with sign-lettering text; on sign brown, a lettering-colored button. Arrows only on forward buttons.
- **Signs**: sign-brown panel, 6px radius, triple inset border (edge, brown, faint lettering line).
- **Trail**: numbered stops on a 3px dashed trail-amber line, set on a full-width forest band on the homepage; the most-used stop gets an amber dot and a "Most shared" tag.
- **Action band**: a tinted full-width band, no border or corners, only where visitors take an action. Use one per page. Guides, news, gear and links stay unboxed; headings, rules and photos organize them.
- **Sections**: no cards. A 3px forest rule on top, an Overpass title, content on stone.
- **Checklists**: white ruled rows, square 22px tick boxes (2px ink border, forest when checked). Severity shown with words and weight: critical items get an amber diamond and bold amber-brown text, important items plain gray, minor items light gray.
- **Filters**: text toggles; the active one is underlined in trail amber.

## 5. Layout Principles
- Content width 90% up to 1160px; reading column about 780px on guides.
- Generous vertical rhythm: 44 to 56px between bands.
- Left-aligned text; centered only on the referral page.

## 6. Depth & Elevation
Flat. No drop shadows on cards; separation comes from rules, the forest band and photography.

## 7. Do's and Don'ts
- Do lead with real owner photos and the buyer's sequence.
- Do keep amber rare: trail, focus, critical markers.
- Don't box something unless you can say why it needs a box, and don't alternate tinted bands down the page.
- Don't use pill chips for stats, colored all-caps badges, icon tiles, cards inside cards, colored left borders, em dashes in new copy, or middle-dot separators outside footers.

## 8. Responsive Behavior
- Below 760px the trail runs vertically, the sign sits under the photo, and the referral sign moves above the news.
- Touch targets at least 44px tall for buttons and tick rows.
