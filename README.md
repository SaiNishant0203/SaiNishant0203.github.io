# sainishant0203.github.io

Personal research site. Plain HTML/CSS/JS, no build step.

## Editing content

Everything you'd normally change is in `content.js`:

- New paper: copy an entry in `publications`, edit it. Add links with `links: { pdf: "...", arxiv: "...", code: "..." }`.
- News: add a line at the top of `news`.
- Projects: `research`. Jobs: `experience`.
- Photo: drop a file in `assets/` and set `photo: "assets/photo.jpg"`.
- CV: replace `assets/Sai_Nishant_Pratapani_CV.pdf` (keep the name).

Inline formatting in any text: `**bold**`, `*italic*`, `[text](url)`.

## Preview locally

```
python -m http.server 8123
```

then open http://localhost:8123

## Files

- `index.html` page structure
- `style.css` styles (colour tokens at the top, light and dark)
- `main.js` renders `content.js` into the page
- `ring.js` the ring-road traffic simulation in the header (Intelligent Driver Model)
- `assets/img/` photo and paper/project figures (click a figure on the site to enlarge it)
