# Yasmin Kahtan — Design Portfolio

A static portfolio site. No build step, no dependencies — plain HTML, CSS and JavaScript.

## Open it

Double-click `index.html`, or run a tiny local server (better, because images load faster):

```bash
cd ~/Desktop/yasmin-kahtan-portfolio && python3 -m http.server 4321
```

Then open http://localhost:4321

## Files

```
index.html        page structure
css/style.css     all styling
js/data.js        ← every project's text and images live here
js/main.js        animations and interactions
assets/           images, one folder per project
```

## Editing your projects

Everything you'd want to change — titles, descriptions, years, which images
show — is in **`js/data.js`**. Each project looks like this:

```js
{
  id: "souvenir",                        // internal name, keep it unique
  title: "Souvenir",
  subtitle: "Chichén Itzá Coasters",
  year: "2026",
  course: "Design Studio II · BID",
  role: "Concept, modelling, prototyping",
  place: "Mexico",
  tutors: "…",                           // optional — delete the line to hide it
  desc: "A souvenir coaster set …",
  cover: "assets/souvenir/01.jpg",       // image shown in the grid
  span: "s7",                            // grid width: s4 s5 s6 s7 s8 s12 (rows add to 12)
  ratio: "r32",                          // cover shape: r45 (4:5) r32 (3:2) r169 (16:9) r11 (1:1)
  gallerySpans: ["g-12","g-6", …],       // optional: widths inside the detail gallery
  images: [ "assets/souvenir/01.jpg", … ] // the detail-page gallery, in order
}
```

Pick `ratio` to match the cover image's real shape so nothing gets cropped badly,
and keep each row of `span` values adding up to 12.

To add a project: drop images into a new folder under `assets/`, copy a block in
`data.js`, and change the fields. The index list, the grid and the detail pages all
build themselves from that file.

## Your photo

Your portrait lives at `assets/portrait/yasmin.jpg` (1040 × 1456). It appears
twice: top right of the hero, and in the About section.

Clicking the hero photo scrolls down to the About section; it is labelled
"About" alongside it.

Both show the **whole photo**, never a crop — the frame takes its shape from the
image, so whatever you put there is what you see. Nothing moves with the cursor.
Hovering only lifts the contrast a little.

To change it, drop a new file over that same path. Portrait orientation suits
the layout best, but any shape works since nothing is cropped. Nothing in the
code needs editing. If the file is ever missing, both places fall back to a
dashed placeholder rather than breaking.

## The ladybug

The cursor is a ladybug, drawn after Aritzia's engraved mark: it turns to face
whichever way you move, its legs scuttle while travelling, and it grows over
anything clickable. It is hidden on touch screens and on narrow windows, where the normal
pointer is used, and it holds still under "reduce motion".

## Putting it online

It's a static site, so it works anywhere:

- **Netlify** — drag the whole folder onto https://app.netlify.com/drop
- **Vercel** — `vercel` in this folder
- **GitHub Pages** — push the folder to a repo, enable Pages on the main branch

## Notes

- Type is one family, Inter, in Light (200) for display and Regular for text —
  a light Swiss grotesque. It loads from Google Fonts; offline it falls back to
  Helvetica, which is close enough that nothing breaks.
- **Regeneration Maxxing images are low-resolution (596px wide).** They were pulled
  off the Canva viewer, which is the largest size it serves without account access.
  To replace them: in Canva choose Share → Download → PNG, then drop the exported
  pages into `assets/regeneration/` over the existing `01.jpg` … `12.jpg`.
- Motion is disabled automatically for anyone with "Reduce motion" turned on.
- Images came out of the files on your Desktop; swap in higher-resolution versions
  any time by replacing the file in `assets/` with the same name.
