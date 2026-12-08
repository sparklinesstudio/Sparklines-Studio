# Sparklines public page design system

Use this document when building or redesigning public marketing and service pages. The working reference is `/ai-seo-agency-kolkata`. Carry the visual language and interaction patterns into new pages, then write the content and choose the illustrations for the actual brief.

The boutique pages (`/boutique-video-production-company-kolkata` and `/best-marketing-company-for-boutiques`) keep the editorial type, colour fields, full-width layout and conversion structure but use clothing films from the existing video gallery as section artwork. Their heroes and section visuals have no mascots or decorative SVGs. Films play muted, loop, start when visible and pause offscreen; they show no playback controls, progress bar, timestamp or film labels. Keep poster frames for loading and reduced-motion preferences.

This is a repository implementation guide. Update it when the approved visual system changes. Admin screens, dashboards, articles and case studies can retain their established layouts unless their brief calls for this treatment.

## Design intent

### Wedding section: a distinct visual identity

The owner-approved wedding expansion uses its own visual system, rather than the marketing-page palette, condensed headlines, mascots, header or footer. The primary landing pages are `/wedding-photoshoot-company-in-india` and `/wedding-videoshoot-company-in-india`, with the exact H1s “Wedding Photoshoot Company In India” and “Wedding Videoshoot Company In India”. Keep the original `/wedding-video-and-photo-shoot-in-india` as a combined overview. Ceremony pages and the shared `/weddings/gallery` live under `/weddings/`. The current templates are in `WeddingEditorial.tsx`; service-specific copy lives in `src/data/weddingLandings.ts`.

- Warm ivory `#faf4e8`, deep maroon `#651d2c`, vermilion `#a52c30`, forest green `#233d32` and marigold `#efc566`. Use the existing Instrument Serif in large editorial headlines, with Arimo body copy.
- Full-width editorial sections, a full-bleed muted video hero, a readable forest-green overlay, thin rules and generous spacing. Use the owner's real photographs as the main visuals. Small owner-requested floral, ring and leaf SVGs may add atmospheric depth around the introduction and enquiry, with restrained blur, opacity and slow floating motion. Keep them decorative, behind the content and clear of controls; they do not replace photography. Ceremony pages use a photographic hero. Remove eyebrow labels, repeated slogans and filler; headings and body copy should explain coverage, planning, costs and delivery simply. This is an intentional exception to the mascot convention.
- Wedding-only header, footer, ceremony cards and related-page links. The brand points to the wedding landing page. Do not add marketing-service, work-archive or main-site contact links to these pages. Consent information is available inline and successful enquiries stay in the wedding experience.
- Use the original `public/logo.png` artwork in both wedding header and footer, with its proportions and colours preserved. Do not replace it with a generated emblem or re-typeset wordmark. Give the footer logo a paper backing for contrast against green.
- Keep a sticky original-logo header with Photography, Films, Pre-wedding, Destinations, Gallery, a keyboard-accessible Services mega menu and an obvious quote link. Smaller screens retain direct Photography and Films links and the full service menu. Measure the header height for anchor offsets and the menu's available viewport height. The footer uses a prominent original logo and both studio numbers: +91 96418 61932 and +91 81015 20236.
- Enquiries use the existing `/api/contact` flow and recognised wedding inquiry identifiers. Give the forest-green enquiry section a visible service-specific H2, clear next steps, a phone link and a generous paper form card. Name, required phone number, location, selectable shoot types and the budget dropdown remain the only lead fields. Show the coverage type and selection count, keep inputs and selected events obvious, and put the form first beneath the heading on phones. Budgets: under ₹50,000, under ₹1.5 lakh, under ₹3 lakh, under ₹5 lakh and more than ₹5 lakh. Email is not required for wedding enquiries. Both client and server validate wedding fields; other service enquiries retain their existing email rules. Keep the submit state, errors, consent and call fallback visible. Do not submit real test enquiries. Scope, travel, optional deliverables and booking requirements must stay clear.
- Use India-wide metadata and `Service.areaServed` set to `Country: India`; do not use the Kolkata-only service schema helper. Keep each page’s visible FAQ, metadata and JSON-LD consistent. Add every canonical wedding page to the sitemap.
- Center the hero headline, description and actions. Use short, slow, eased entrances: hero words travel without rotation; text and tiles rise 12–22px with a restrained stagger. Avoid nested reveal systems animating the same content. The two main introductions place copy on the left and one large photograph with a smaller overlapping inset on the right, with space reserved inside the composition for the inset and its shadow. Ceremony introductions retain aligned photo pairs. Animate each photo group together. `WeddingTransition` keeps full-frame aligned rows between sections; never oversize, independently shift or zoom their images inside a clipped strip. Keep the shared maroon/green route transition. Remove the wedding motion switches; continue respecting reduced motion automatically, including decorative SVGs. Background video pauses offscreen and in hidden documents. `WeddingAnchorSync` preserves direct hash destinations.
- Keep the main target keyword in each landing page's H1, metadata title and description. Use related terms naturally in useful H2s and copy: candid wedding photography, pre-wedding photoshoots, bridal portraits, cinematic wedding films, ceremony videography and packages/costs. Photography and video pages have distinct content and keyword lists. Avoid repetitive keyword stuffing or ranking claims.
- The owner confirmed the supplied Instagram posts are work produced by their team. `importedWeddingMedia.json` retains all 18 source links and publication accounts. Its 84 photographs and 13 videos stay in Cloudinary without resize, quality, format-conversion or eager transformations. `cachedMediaUrl` delivers those unchanged bytes through `/media/cloudinary/` and the site's CDN. Do not run these originals through `next/image` optimisation or add `q_auto`/width transformations. Source dimensions and SHA-256 checksums are recorded; Instagram-delivered files are not camera masters. The retired palace illustration remains documented in `docs/wedding-artwork.md`.
- Ceremony cards use real portfolio photographs with gentle hover zoom. Do not reintroduce the retired illustrated cards in the current templates.
- Gallery layouts use justified masonry rows with proportional tile widths and equal row heights. Distribute remainders to avoid isolated final tiles; every row, including the final row, fills the width and ends flush. Retain the complete original photo/video frame. The shared Gallery renders all 84 photos and 13 films, with no tabs or filters; landing previews link to the full collection.
- Videos use icon-only custom play/pause and sound controls, with native timelines disabled. The central button fades out smoothly while playing and stays hidden on pointer hover; keyboard focus can reveal it. The full video remains clickable to pause. Films play on request, one at a time, and pause offscreen or in a hidden document. Errors offer a local retry, with no original-post links. The photo dialog retains full-frame viewing, keyboard navigation, focus return and scroll locking.
- Site-wide image delivery uses a 31-day minimum Next Image cache and a bounded public-image service-worker cache (96 entries / estimated 128 MB). The worker caches successful images only, bypasses admin, HTML, APIs, non-images and byte-range requests, and routes direct Cloudinary image misses through the site's CDN. Versioned URLs expire after a year in that browser cache; unversioned entries expire after a day. Never prefetch the full gallery or recompress wedding media. First uncached views and CDN eviction can still reach Cloudinary. See `docs/media-delivery.md`.
- Candid photography, cinematic films and bridal portraits have dedicated service pages. Every wedding page links to the ceremony chapters and the three craft services, with contextual and related-page links chosen by topic. Maintain these relationships in `relatedWeddingPages`, not a random cyclic selection.
- Verify 320px, mobile and wide desktop; ceremony navigation, enquiry validation and success/error states; reduced motion; canonical/schema output; and the absence of marketing links.

An editorial creative studio with playful, hand-built characters. Oversized condensed headlines, expressive serif phrases, full-width colour fields, illustrated stories and obvious ways to enquire. The page should feel confident and lively while remaining easy to read and use.

Crency's [homepage](https://crency.agency/) informed the oversized typography and icons joining a sentence. The approved Sparklines hero is cleaner: one clear service headline and one expressive mascot, with no looping arrow or floating sticker collection. Use Sparklines' own palette, content, characters and commercial offer.

## Visual tokens

| Role | Value | Use |
| --- | --- | --- |
| Paper | `#f3f3ef` | Main background and cards on blue fields |
| Ink | `#11130f` | Headlines, illustration outlines, key borders |
| Studio blue | `#073bff` | Primary CTA, expressive serif text, service sections |
| Studio orange | `#ff601c` | CTA interludes, drawn lines, mascot details |
| Pale blue | `#e8edff` | Scroll stories, supporting illustrations, enquiry section |
| Body copy | `#505651` | Explanations and supporting text |
| Rule | `#cccec5` | Paper dividers and quiet card borders |
| Supporting character colours | `#a8b9ff`, `#b9d9ca`, `#ffb48d`, `#cbd8ff`, `#f3cd76` | Occasional stickers and mascot variations |

Use solid backgrounds. Keep outlines thin and crisp, corners mostly square, and shadows small and offset. Round a character, seal or speech shape for a reason. Keep the enquiry form and primary CTAs clearly recognisable.

## Typography and voice

- Hero and uppercase heading phrases: `Impact, "Arial Narrow", Arial, sans-serif`, weight 400, tight tracking around `-.035em`.
- Expressive phrases: the existing `--font-instrument-serif`, Georgia fallback, weight 400, sentence case and tighter tracking. Use the same family on desktop and mobile.
- Body: the existing `--font-arimo`, Arial fallback, generally 15–16px on desktop and 13–16px on mobile; line height about 1.65–1.8.
- Small labels: monospace, 9–11px, mild letter spacing. Reserve tiny text for decoration; important offer details belong in readable body copy.
- Section titles: roughly 34–59px; the featured scroll-story title can be 42–94px. Hero type scales with viewport width and must be checked at 320px.
- Keep one H1 that names the service and location. The AI SEO page uses exactly “AI SEO Agency Kolkata”. Keep metadata consistent with that title. Give each section an H2; use H3 for cards and process steps.
- Write around a buyer's problem, useful outcomes and concrete deliverables. Avoid unsupported rankings, guarantees, invented reviews, client counts or revenue results.
- A playful heading still needs a useful explanation. Keep paragraphs short and give service cards a tangible output.

## Full-width layout

Every main section spans the available viewport width. Avoid a shared 1280px or 1440px maximum-width wrapper around these sections.

- Desktop horizontal gutter: approximately `clamp(24px, 5.2vw, 100px)`.
- Mobile gutter: 22–24px.
- Default section spacing: about 96px vertically on desktop, 70px on tablets, and 58px on mobile.
- Keep individual paragraphs around 45–65 characters per line even in a full-width section.
- Use purposeful asymmetry: illustration left and explanation right, followed by a contrasting full-width section.
- Two-column stories collapse to a clear single-column reading order below 700px.
- Service cards use three columns on wide screens, two on tablets and one on mobile. Process steps use four, two and one respectively.
- Keep real HTML content and CTAs outside moving decorative layers.

## Page blueprint

Adapt the sequence to the service rather than copying AI SEO wording.

1. **Hero:** small studio/service kicker, an explicit service-and-location H1 with expressive serif treatment, and one relevant mascot with room around it. Follow with a short benefit-led explanation, primary enquiry CTA and secondary section link.
2. **Context strip:** the platforms, disciplines or channels relevant to the actual service. Avoid treating platform marks as endorsements.
3. **Buyer question:** an illustrated scene on the left and the buyer's problem and agency approach on the right.
4. **Featured scroll story:** one memorable, reversible scroll sequence that explains the service or brings relevant concepts together.
5. **Investment or fit:** explain when the service is useful and what determines the scope. Use a practical example or a clearly labelled calculation where appropriate.
6. **Contrasting CTA interlude:** orange field, character illustration and an actionable next step.
7. **Scope:** blue field with paper cards, a mascot, short explanation and concrete deliverable per card. Repeat the enquiry CTA.
8. **Process:** a numbered, connected sequence with a clear output at every stage.
9. **Business fit:** a visual story and specific customer types, use cases or buying situations.
10. **FAQs:** native `details` and `summary` disclosures. The answers should remove real buying objections.
11. **Enquiry:** explain what happens next, show the founders where appropriate, and embed the existing service-aware `ContactForm`.
12. **Related services and shared footer.**

## Expressive hero

Reference: `src/app/ai-seo-agency-kolkata/AiSeoHero.tsx` and `ai-seo-hero.module.css`.

Keep the service immediately clear. The AI SEO H1 reads “AI SEO Agency Kolkata”. Set “AI SEO” and blue italic “Agency” on the first line and give “Kolkata” a larger display line of its own. Keep the buying question, service explanation and proposal link together below the title.

Give the hero one illustrated print. The orange search-console character sits inside a cobalt field with a halftone disc and perspective floor. The field stays fixed while the character responds to the pointer. Use the thin ink border, slightly tilted paper and hard offset shadow to give the artwork depth.

Set the headline lines about 90ms apart. Land the console on its feet, turn its tuning dial, wave once and end with a blink. Keep the eye tracking and bounded pointer response on separate layers. The CTA is available throughout the entrance.

On mobile, keep the same type hierarchy. Place the explanation and proposal link before the illustration so a buyer can act immediately.

## Section motion

`StudioMotion` owns the motion preference and `MotionSwitch`. `AiSeoMotion` observes elements once as they enter the viewport.

| Attribute | Behaviour |
| --- | --- |
| `data-ai-reveal` | One content block enters with a short rise/fade |
| `data-ai-sequence` | Child blocks enter in approximately 100ms increments |
| `data-ai-scene` | An illustration plays its authored sequence |
| `data-ai-character` | Character layers enter with a small turn and spring-like scale |
| `data-ai-arm="wave"` | One shoulder-anchored greeting with the sleeve, cuff and glove moving together |
| `data-ai-draw` | A normalised SVG stroke draws in |

Typical section entrances take 590–800ms. Movement is small: 16–36px for content; illustration pieces can travel farther. Keep the endpoint stable. Visible content must remain available before JavaScript loads, when motion is disabled and when an observer is unavailable.

Separate transform layers: section entrance outside, pointer interaction inside, and pupil translation inside the SVG. Avoid giving two animation systems ownership of the same transform.

## Featured icon-to-text scroll sequence

Reference: `AiPlatformStory.tsx` and `ai-platform-story.module.css`. The current five tools are ChatGPT, Gemini, Grok, Claude and Meta AI.

- Use a sticky stage below the fixed navigation. The current desktop stage starts at 84px and mobile at 72px.
- The surrounding scroll runway is currently 270svh on desktop and 235svh on mobile. Keep enough dwell time to read the final sentence and use its CTA.
- Measure each final inline slot from the rendered DOM. Re-measure after fonts load and when the stage or slots resize. Do not hard-code docking coordinates for a single viewport.
- Compute progress from the actual runway geometry after enhancement. It must work after a reload, restored scroll position, hash navigation and device rotation.
- Feed the progress through a responsive spring: stiffness 210, damping 32, mass .45. Use the same progress clock for text, icons and opacity.
- The journey is a large row, a wider scattered constellation, a gathering position and a precise inline resting position. Vary the rotations and timing slightly between icons.
- Use eased travel, a restrained scale overshoot and a small final settling movement. Icons must dock exactly into their text slots once the motion settles.
- Reveal platform phrases in order. Keep the final phrase and CTA fully legible; hide the CTA from interaction until it becomes visible.
- Optional thin orbit paths and a quiet progress rule can reinforce the journey. Keep them subordinate to the text.
- Scroll backwards reverses the story. Do not hijack the wheel or trap the reader inside a custom scroll container.
- Motion-off and reduced-motion modes render normal document flow with static inline icons and a working CTA. They must not leave a tall blank runway.

When reusing this pattern, use icons that are meaningful to the new service. Preserve any asset licence and attribution files.

## Mascot artwork and cursor interaction

Artwork lives in `src/components/studio/AiSeoArtwork.tsx` and `AiSeoCharacters.tsx`. Reuse a character when appropriate, or create a service-specific vector character with the same visual language: solid brand colours, dark outlines, oversized eyes, a simple expression, small limbs and a small grounding shadow.

Wrap decorative artwork with `InteractiveMascot` from `src/components/studio/InteractiveMascot.tsx`. It is designed for static SVG children or decorative tiles, never form fields, links or text blocks.

Use the `GlovedArm`, `SneakerLeg` and `MascotFace` drawings in `SearchMascotParts.tsx` for related characters. Place each limb origin inside the torso silhouette, draw the limbs first, then paint the body over the joints. Put placement, mirroring and rotation on the outer group. The inner arm rotates in local coordinates around the shoulder at (0, 0). For charts, draw the shaft and arrowhead as one closed contour and reveal that contour with a clip. Inspect the joins both at rest and midway through a gesture.

For eyes that follow the cursor, keep the white eye shapes stationary and put only pupils inside a nested group:

```tsx
<InteractiveMascot>
  <svg viewBox="0 0 180 150" role="img" aria-label="A helpful studio character">
    {/* stationary face and white eye shapes */}
    <g data-ai-pupils data-pupil-range="3">
      {/* pupil shapes */}
    </g>
  </svg>
</InteractiveMascot>
```

The pupil range is measured in SVG user units. Start around 3 units for a 180px viewBox and 6–8 units for a larger face. Keep pupils inside the eye whites at the extremes. A separate `data-ai-eyes` group can contain entrance effects without overwriting pupil translation.

The wrapper uses spring-based translation and a slight turn to retreat from a nearby cursor. Normal character strength is 22px, small character strength 14px and platform tile strength 12px. The influence radius adapts to the artwork's size, roughly 130–360px. Keep all movement bounded and return softly to neutral.

Only visible artwork on devices with a fine mouse pointer tracks the cursor. Pointer exits and window blur reset the character. Touch devices, reduced-motion preferences and the motion-off switch get static artwork. The decorative moving layer does not intercept clicks.

## Conversion and navigation

- Use a specific primary action and repeat it after the main buying information. On AI SEO, primary links point to `#ai-enquiry-form`.
- Preserve the existing `findServiceInquiry` and `ContactForm` integration so enquiries identify their service.
- Keep names, labels, errors and consent controls visible and usable. Avoid adding friction to the form for a visual effect.
- Use native section anchors. Keep fixed-navigation scroll offsets so the destination is not covered by the header.
- Reuse `HeaderNavigation`, `BrandFooterBanner` and the shared page transition.
- The global root layout mounts `Curtains` with `effect="bands"`. Its three angled bands use moving words, blinking eyes and rotating motifs in cream, orange and blue.
- Avoid mounting another transition per page. The shared transition waits for the destination route, preserves hash destinations and bypasses admin navigation and reduced-motion preferences.

## SEO and accessibility

- Keep service metadata, canonical URLs, service data and FAQ data aligned with the visible content.
- The AI SEO page intentionally has **no visible breadcrumb bar**. Continue passing `breadcrumbs: serviceTrail(service)` into `serviceGraph` so the `BreadcrumbList` remains in JSON-LD.
- Do not remove breadcrumb schema when removing a visual breadcrumb component.
- Preserve meaningful landmark structure, one H1, ordered section headings, descriptive image alternatives and visible keyboard focus.
- Decorative paths and duplicate visual icons are `aria-hidden`. Information must be conveyed by the surrounding HTML text too.
- Never make an essential action depend on a hover, cursor chase or animation finishing.
- Test reduced motion and the page motion switch. Both must expose the complete content in a usable static layout.

## Implementation references

| Concern | Reference |
| --- | --- |
| Page structure, schema, form integration | `src/app/ai-seo-agency-kolkata/page.tsx` |
| Hero composition and local styles | `AiSeoHero.tsx`, `ai-seo-hero.module.css` in that route |
| Section observer and reveal attributes | `AiSeoMotion.tsx` in that route |
| Scroll story and slot measurement | `AiPlatformStory.tsx`, `ai-platform-story.module.css` in that route |
| Section tokens and layouts | `ai-seo.module.css` in that route |
| Motion preference | `src/components/studio/StudioMotion.tsx` |
| Cursor-aware artwork | `src/components/studio/InteractiveMascot.tsx` |
| Character artwork | `src/components/studio/AiSeoArtwork.tsx`, `AiSeoCharacters.tsx` |
| Global route transition | `src/components/ui/curtains.tsx`, `PageTransitionBands.tsx` |

## Completion checks for new pages

Check a fresh load and a client-side navigation. Inspect 320px, a normal mobile width and a wide desktop. Confirm full-width sections, readable text, clear CTAs and no horizontal overflow. Check sticky-stage entry, mid-scroll, final docking, reverse scrolling and resizing. Move the pointer near a character and then leave the window; check both eyes and repulsion. Switch motion off and verify the static layout and CTA. Verify schema and the absence of a visible breadcrumb if using this page style.

Run focused lint, TypeScript or the production build, and `git diff --check`. Reuse the existing form flow without sending real test enquiries unless that submission is explicitly requested.

## SEO portfolio and case studies

The SEO portfolio uses the same paper, ink, blue and orange system. Its shared implementation is `SearchCaseStory.tsx`, with project-specific editorial content in `src/data/searchCaseDetails.ts` and styling in `search-portfolio-editorial.css`.

- Keep the case-study sequence: illustrated hero, headline results, chapter links, expandable project facts, challenge, four illustrated strategy chapters, conversion interlude, results with measurement context, rationale, service-aware enquiry and related projects.
- All published SEO projects appear in the work-page archive through `SearchCaseGrid`. Use three columns on wide screens, two on tablets and one on mobile, with thin ink borders, paper cards, small offset shadows and restrained pointer tilt.
- Covers use authored SVG scenes in `SearchCaseArtwork`, with a different industry illustration for each project. Supporting SVGs explain the strategy; they are decorative diagrams rather than analytics screenshots or measured data plots.
- Keep text and reported metrics in HTML. Credit Sparklines Studio for project delivery, as confirmed by the owner. Preserve the supplied figures, periods and attribution; expanded explanations must not introduce invented results or testimonials.
- Animation, pointer response and SVG pupil tracking respect `StudioMotion`, its visible motion switch and the operating system's reduced-motion preference. Maintain a complete static page when movement is off.
- Preserve each project URL and canonical. Each case study links to its relevant SEO service, the work archive and other search projects, with page, breadcrumb and article structured data.
