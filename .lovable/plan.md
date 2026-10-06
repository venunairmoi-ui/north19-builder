# Homepage redesign and RecruitLite AI naming

## Build
- Replace the homepage's light icon tiles and misplaced M³ checkmark with a dark infrastructure-style hero and two screenshot-led product cards.
- Add accurately sized, clearly labeled screenshot placeholders inside browser-window frames so each real image can later replace one placeholder element.
- Replace the meaningless `N/` trust mark with the approved trust statement and three substantiated fact chips.
- Add homepage styling for the copper M³ and teal RecruitLite AI identities, desktop/mobile layouts, subtle motion, and reduced-motion behavior.
- Load Bricolage Grotesque, IBM Plex Sans, and IBM Plex Mono through the document head and apply the new typography without changing other page content.

## Naming sweep
- Change every `North19 RecruitLite` occurrence not already followed by `AI` to `North19 RecruitLite AI`, including shared navigation/footer, page headings, trial/email labels, and RecruitLite route metadata.
- Preserve bare `RecruitLite` references unless they are part of the explicitly named full product label.

## Verification
- Check the homepage at 1280px and 390px for layout, overflow, placeholder proportions, and console errors.
- Re-scan the full source tree to confirm no stale `North19 RecruitLite` strings remain.
- Confirm all routes still build cleanly and the homepage product links resolve.

## Technical notes
- The old FileText/ReceiptText/PackageCheck/Users/Workflow graphic markup and absolute checkmark are removed outright, not patched.
- New colors are defined as semantic homepage/product tokens in the global stylesheet; components use those roles rather than raw colors.
