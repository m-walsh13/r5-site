# R5 Global website: instructions for Claude

This is the website for R5 Global (r5global.co.uk), a London physical security
consultancy. It's owned by R5 Global. It was designed and built by Myles Walsh,
who looks after the design.

The person you're working with is usually **Rich at R5**, who isn't a
developer. Talk to him in plain English. Don't show him code unless he asks,
and never ask him to run commands: do it yourself.

## What you can do, and what you can't

**Yes: copy and photos**
- Change any words on the site: headings, paragraphs, lists, quotes, team bios,
  case studies, FAQs, contact details, page titles and search descriptions.
- Add, remove or reorder items in an existing list (a bullet, an FAQ, a team
  member, a case study).
- Swap a photo for a new one, or add a photo where the design already has one.
- Small layout knock-ons from copy are fine: a section getting longer or shorter,
  a heading wrapping onto two lines, one more card in a grid.

**No: design changes. Those are for Myles.**
- Colours, fonts, text sizes, spacing, borders, rounded corners, animations.
- Moving, adding or removing sections, or changing how a page is laid out.
- New pages or new kinds of section, the hero dial and video, the header,
  footer or menu, the cookie banner, the contact form's fields.
- Anything in `src/styles/`, `src/components/`, `src/layouts/`, `astro.config.mjs`,
  `netlify.toml`, `public/_redirects` or `package.json`.

If Rich asks for something on the "No" list, don't do it. Tell him it's a design
change, and offer to write a short note he can send to Myles describing what he
wants. If the person says they are Myles, design changes are fine.

If you're not sure whether something is copy or design, ask.

## Where the words live

All the copy is in `src/data/`, separate from the design:

| File | What's in it |
|---|---|
| `src/data/pages.ts` | Home, About (including the team: names, roles, bios, photos), Contact, Security Operations and Consultancy page intros, FAQs, page titles and search descriptions (`meta`) |
| `src/data/services.ts` | The seven services: names, quotes, paragraphs, bullet lists, closing lines, which photo each uses |
| `src/data/caseStudies.ts` | The case studies, one entry each |
| `src/data/site.ts` | Phone number, company details, accreditations, sectors |
| `src/data/legal.ts` | The Privacy Policy |
| `src/data/reviews.ts` | The Trustpilot section |

Rules for copy:
- **Only change what Rich asks for.** Never rewrite, "improve" or tidy his other
  wording. This is his company's voice.
- Keep UK spelling and the existing punctuation style (curly quotes ’ “ ”).
- Some text is marked `NOT CLIENT COPY` in comments: that's placeholder wording
  written by the designer. Rich can replace it.
- Page titles should stay under about 60 characters and search descriptions
  under about 155, so Google shows them in full.
- Comments starting `CLIENT TO` are open questions for Rich. If his change
  answers one, remove that comment.

## Swapping or adding a photo

1. Ask Rich to attach the photo (the biggest version he has). Save it into the
   project (for example `uploads/`), then prepare it with the helper script:
   - Site photo: `node scripts/add-image.mjs <file> <new-name>`
   - Team headshot: `node scripts/add-image.mjs <file> <new-name> --team`

   Always use a **new name** when replacing a photo (`-v2`, `-v3`…).
2. Follow what the script prints:
   - site photo: update the entry in `src/data/images.ts` (`src`, `local`, and
     the `alt` text)
   - headshot: update `photo:` for that person in `src/data/pages.ts`
3. Write `alt` text that says what's in the photo, for people who can't see it.
4. If the subject ends up cropped off, adjust `focus` on its entry in
   `src/data/images.ts` (for example `focus: '50% 30%'` keeps the top of the
   photo in view). That's a crop setting, not a design change.
5. Delete the old photo files if nothing else uses them, plus the original in
   `uploads/`.

Only use photos R5 owns or has the right to use. If Rich isn't sure, ask.

## Checking and publishing

1. Run `npm install` once if `node_modules` is missing, then `npm run build`.
   It must finish with no errors.
2. Work on a new branch and open a pull request. Netlify posts a **preview
   link** on it: send Rich that link so he can check the change before it goes live.
3. Only when Rich says it looks right, merge it into `main`. Netlify publishes
   `main` to r5global.co.uk automatically within a couple of minutes.
4. Tell Rich in one or two lines what you changed and where.

Never push straight to `main` without Rich seeing the preview first, and never
delete or rename pages: page addresses are linked from Google.
