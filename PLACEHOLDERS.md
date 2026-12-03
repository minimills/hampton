# Placeholder assets

Every image in `src/assets/placeholders/` is a generated tile that reads
**PLACEHOLDER** with its intended subject. None is a real photograph, and no
stock photo of a real person is presented as our team (CLAUDE.md §7).

| File | Used on | Intended subject |
|---|---|---|
| `hero-background.jpg` | Home hero (full-bleed background) | Clinic interior, wide, calm |
| `hero-dentist.jpg` | unused since the hero rework | Dentist at the practice |
| `process.jpg` | Home · three steps | Welcome desk / reception |
| `service-hygiene.jpg` | Home · everyday care split | Hygiene appointment |
| `service-cosmetic.jpg` | spare | Cosmetic consultation |
| `detail-1/2/3.jpg` | Home · cosmetic image row | Treatment room, waiting area, team |
| `bento-feature.jpg` | Home · bento feature tile | Evening appointment |
| `testimonial.jpg` | Home · full-bleed testimonial | Patient in the practice |
| `public/og-default.svg` | Open Graph card | Social share artwork |

Alt text on each begins "Placeholder: …". When real photography arrives,
replace the file at the same path and rewrite the alt text to describe the
actual photograph.

Copy marked `TODO(content)` lives in `src/data/site.json` and
`src/data/home.json` (editable in Pages CMS — see `EDITING.md`) — clinic name, phone, address, hours, dentist name,
testimonial attribution and the three metric figures.

## Replacing the hero background

It sits behind the whole hero band, so it needs to be wide and quiet in the
left half where the headline sits. Drop the new file in at
`src/assets/placeholders/hero-background.jpg` (or change the import in
`src/components/sections/Hero.astro`). The cream scrim keeps the copy readable
over a light or a dark photograph, so no contrast rework is needed.
