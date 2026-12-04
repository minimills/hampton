# Editing the website

You do not need to touch code to change anything on the site.

## One-time setup

1. Go to **https://app.pagescms.org** and sign in with your GitHub account.
2. Give it access to the **minimills/hampton** repository.
3. Open the repository. You will see two sections: **Home page** and
   **Clinic details**.

## Making a change

1. Click a section, edit the fields, press **Save**.
2. Saving records the change in GitHub and the site rebuilds with your new text.

## What you can change

**Clinic details** — practice name, tagline, the description Google shows,
phone number (both the one shown and the one the call button dials), email,
address, opening hours, social links, the Book button's wording, the
announcement bar at the top (including switching it off), **the main menu and
its dropdowns**, the footer link columns, the footer bottom row, the small
print, and the wording of the "page not found" page.

**Home page** — every section: the hero (headline, intro, buttons, background
photo and both floating cards), the insurance strip, the three steps, both
service sections, the care tiles, the three numbers, the patient quote (with a
switch to hide the whole band), the "who we look after" cards, the first-visit
list, and the closing band.

## Photographs

Every photo on the site is editable. Click an image field, upload your picture,
and the site resizes it and converts it to modern formats automatically, so
pages stay fast. You do not need to prepare the file first.

**Always fill in the "photo description" box** next to each image. It is read
aloud to blind visitors and shown if the image fails to load. Describe what is
in the picture — "Our hygienist with a patient", not "photo" or "dental". Two
fields say to leave them empty: the hero and quote backgrounds are decorative,
and describing them would just add noise for screen-reader users.

## Three things worth knowing

- **The three numbers.** Leave a number empty and the site shows
  "Figure to confirm" rather than inventing a statistic. Fill them in when you
  have the real figures.
- **The headline** uses `<br>` to force a line break. Leave it unless you want
  the line to break somewhere else.
- **Menu links must point at pages that exist.** Changing a menu label is
  always safe; changing where it points is not. If you are unsure, ask.

## What still needs a developer

- Adding a brand new page.
- Changing colours, fonts or layout.
- Anything marked `TODO(content)` is a placeholder waiting for real wording —
  you can edit those directly.
