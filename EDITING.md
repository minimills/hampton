# Editing the website

You do not need to touch code to change the words on the site.

## One-time setup

1. Go to **https://app.pagescms.org** and sign in with your GitHub account.
2. Give it access to the **minimills/hampton** repository.
3. Open the repository in Pages CMS. You will see two sections in the sidebar:
   **Home page** and **Clinic details**.

## Making a change

1. Click the section you want, edit the fields, and press **Save**.
2. Saving records the change in GitHub, and the site rebuilds with your new text.

## What you can change

**Clinic details** — practice name, tagline, the description Google shows,
phone number (shown and the one the call button dials), email, address,
opening hours, social links, the announcement bar at the very top (including
switching it off), and the small print in the footer.

**Home page** — the hero headline, intro, button labels and both floating
cards; the insurance strip; the three steps; the care tiles; the three
numbers; the patient quote (and a switch to hide that whole band); the
"who we look after" cards; the first-visit list; and the closing band.

### Two things worth knowing

- **The three numbers.** Leave a number empty and the site shows
  "Figure to confirm" rather than inventing a statistic. Fill them in once you
  have the real figures.
- **The headline** uses `<br>` to force a line break. Leave it where it is
  unless you want the line to break somewhere else.

## What still needs a developer

- **Photographs.** Images are currently generated placeholders. Swapping them
  needs a developer so they stay fast and correctly sized — see
  `PLACEHOLDERS.md` for the list and what each one should show.
- **Menu and pages.** Adding a page, or changing the navigation menu, is a code
  change.
- Anything marked `TODO(content)` in the CMS is a placeholder waiting for the
  real wording.
