# Placeholder assets

Every image in `src/assets/uploads/` is a generated tile that reads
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

## Replacing photographs

**Every image is now editable in Pages CMS** — upload in the image field and
Astro still resizes it and converts it to AVIF/WebP, because the media folder
is `src/assets/uploads` rather than `public/`. Uploading a large photo straight
from a camera is fine.

The hero background sits behind the whole band, so it wants to be wide and
quiet on the left where the headline sits. The cream scrim keeps copy readable
over a light or dark photograph (verified to 4.60:1), so no contrast rework is
needed whatever is uploaded.

Fill in the matching "photo description" field for accessibility. The hero and
quote backgrounds are decorative and should be left empty.
