(function () {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const md = (s) => esc(s)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
  const ext = (u) => (/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : "");

  // Header and hero
  $("brand").textContent = S.name;
  $("name").textContent = S.name;
  $("title").textContent = S.title;
  $("inst").textContent = S.institution;
  $("degree").textContent = S.degree;
  const photo = $("photo"); photo.src = S.photo; photo.alt = "Photo of " + S.name;
  $("links").innerHTML = S.links.map((l) => `<a class="${l.strong ? "strong" : ""}" href="${esc(l.url)}"${ext(l.url)}>${esc(l.label)}</a>`).join("");

  // About
  $("about-text").innerHTML = S.about.map((p) => `<p>${md(p)}</p>`).join("");
  $("interests").innerHTML = S.interests.map((i) => `<li>${md(i)}</li>`).join("");

  // full: optional larger image shown when the thumbnail is clicked
  const thumb = (src, alt, cap, tag, full) => src
    ? `<button class="thumb" type="button" data-src="${esc(full || src)}" data-cap="${esc(cap)}" aria-label="Enlarge figure">${tag ? `<span class="tag">${esc(tag)}</span>` : ""}<img src="${esc(src)}" alt="${esc(alt || "")}" loading="lazy"></button>`
    : "";

  // BibTeX from the publication fields
  const bibAuthor = (a) => a.split(/,\s*|\s+and\s+/).filter(Boolean).map((n) => {
    const parts = n.trim().split(/\s+/); const last = parts.pop(); return `${last}, ${parts.join(" ")}`;
  }).join(" and ");
  const bibtex = (p) => {
    const last = p.authors.split(/,|\s+and\s+/)[0].trim().split(/\s+/).pop().toLowerCase();
    const word = (p.title.match(/[A-Za-z]{4,}/) || ["paper"])[0].toLowerCase();
    return `@inproceedings{${last}${p.year}${word},\n  title     = {${p.title}},\n  author    = {${bibAuthor(p.authors)}},\n  booktitle = {${p.booktitle}},\n  year      = {${p.year}}\n}`;
  };

  // Publications, grouped
  const LBL = { pdf: "PDF", arxiv: "arXiv", doi: "DOI", poster: "Poster", slides: "Slides", code: "Code", video: "Video" };
  const authors = (a) => esc(a).split(esc(S.me)).join(`<span class="me">${esc(S.me)}</span>`);
  const groups = [];
  S.publications.forEach((p, i) => {
    let g = groups.find((x) => x.name === p.group);
    if (!g) groups.push((g = { name: p.group, items: [] }));
    g.items.push([p, i]);
  });
  $("pubs").innerHTML = groups.map((g) => `
    ${g.name ? `<h3 class="group">${esc(g.name)}</h3>` : ""}
    <ol class="entries">${g.items.map(([p, i]) => {
      const L = p.links || {};
      const main = L.pdf || L.arxiv || L.doi;
      const title = main ? `<a class="e-title" href="${esc(main)}"${ext(main)}>${md(p.title)}</a>` : `<p class="e-title">${md(p.title)}</p>`;
      const acts = [];
      if (p.abstract) acts.push(`<button type="button" data-drawer="abs-${i}" aria-expanded="false">Abstract</button>`);
      if (p.booktitle) acts.push(`<button type="button" data-drawer="bib-${i}" aria-expanded="false">BibTeX</button>`);
      Object.entries(L).forEach(([k, u]) => { if (u) acts.push(`<a href="${esc(u)}"${ext(u)}>${LBL[k] || esc(k)}</a>`); });
      return `<li class="entry${p.image ? "" : " noimg"}">
        ${thumb(p.image, p.alt, p.title, p.tag, p.full)}
        <div>
          ${title}
          <p class="authors">${authors(p.authors)}</p>
          <p class="venue"><em>${md(p.venue)}</em>${p.status ? `. <span class="status">${esc(p.status)}</span>` : ""}</p>
          ${p.tldr ? `<p class="desc">${md(p.tldr)}</p>` : ""}
          ${acts.length ? `<p class="acts">${acts.join("")}</p>` : ""}
          ${p.abstract ? `<div class="drawer" id="abs-${i}" hidden><p>${md(p.abstract)}</p></div>` : ""}
          ${p.booktitle ? `<div class="drawer" id="bib-${i}" hidden><pre>${esc(bibtex(p))}</pre><button class="copy" type="button">Copy</button></div>` : ""}
        </div>
      </li>`;
    }).join("")}</ol>`).join("");

  document.addEventListener("click", async (e) => {
    const t = e.target.closest("[data-drawer]");
    if (t) {
      const d = $(t.dataset.drawer); d.hidden = !d.hidden; t.setAttribute("aria-expanded", String(!d.hidden));
      return;
    }
    const c = e.target.closest(".copy");
    if (c) {
      try { await navigator.clipboard.writeText(c.previousElementSibling.textContent); c.textContent = "Copied"; }
      catch (err) { c.textContent = "Select and copy"; }
      setTimeout(() => (c.textContent = "Copy"), 1600);
    }
  });

  // Research projects
  $("research-list").innerHTML = S.research.map((r) => `
    <li class="entry${r.image ? "" : " noimg"}">
      ${thumb(r.image, r.alt, r.title, null, r.full)}
      <div>
        <p class="e-title">${md(r.title)}</p>
        <p class="meta">${esc(r.where)}${r.with ? ", with " + esc(r.with) : ""}<span class="muted"> &middot; ${esc(r.period)}</span></p>
        <p class="desc">${md(r.text)}</p>
      </div>
    </li>`).join("");

  // Recent activity
  const SHOWN = 5;
  $("news-list").innerHTML = S.news.map((n, i) =>
    `<li${i >= SHOWN ? " hidden" : ""}><span class="date">${esc(n.date)}</span><span class="dot" aria-hidden="true"></span><p>${md(n.text)}</p></li>`).join("");
  if (S.news.length > SHOWN) {
    const b = document.createElement("button");
    b.className = "more"; b.type = "button"; b.textContent = "Show earlier activity";
    b.onclick = () => { document.querySelectorAll("#news-list li[hidden]").forEach((li) => (li.hidden = false)); b.remove(); };
    $("news-list").after(b);
  }

  // Experience
  $("exp-list").innerHTML = S.experience.map((x) => x.group
    ? `<h3 class="xgroup">${esc(x.group)}</h3>`
    : `<div class="xp">
        <p class="when">${esc(x.period)}<span>${esc(x.place)}</span></p>
        <div><p class="role">${esc(x.role)}</p><p class="org">${esc(x.org)}</p>${x.with ? `<p class="with">${md(x.with)}</p>` : ""}</div>
      </div>`).join("");

  // Honours and positions
  $("honours-list").innerHTML = S.honours.map((h) => `<li><span class="d">${esc(h.date)}</span><strong>${esc(h.title)}</strong>. ${md(h.text)}</li>`).join("");
  $("positions-list").innerHTML = S.positions.map((h) => `<li><span class="d">${esc(h.date)}</span><strong>${esc(h.title)}</strong>, ${esc(h.org)}</li>`).join("");

  // Contact
  $("contact-body").innerHTML = `<p>${md(S.contact.text)} Email: <a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p><p class="muted">${esc(S.contact.address)}</p>`;

  $("foot-name").textContent = "© " + new Date().getFullYear() + " " + S.name;
  $("updated").textContent = S.updated;

  // Lightbox
  const lb = $("lightbox");
  document.addEventListener("click", (e) => {
    const f = e.target.closest(".thumb");
    if (f && lb.showModal) {
      // The full-size image is created only when a figure is opened, so the page never holds an empty <img>.
      const img = new Image(); img.src = f.dataset.src; img.alt = f.querySelector("img").alt;
      $("lightbox-fig").replaceChildren(img);
      $("lightbox-cap").textContent = f.dataset.cap; lb.showModal();
    } else if (e.target === lb) lb.close();
  });

  // Theme (light by default)
  const root = document.documentElement;
  $("theme-btn").addEventListener("click", () => {
    const dark = root.dataset.theme !== "dark";
    if (dark) root.dataset.theme = "dark"; else delete root.dataset.theme;
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
    window.dispatchEvent(new Event("themechange"));
  });

  // Highlight the current section in the nav
  const links = new Map([...document.querySelectorAll(".nav a")].map((a) => [a.getAttribute("href").slice(1), a]));
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting) { links.forEach((a) => a.classList.remove("active")); links.get(en.target.id)?.classList.add("active"); }
    }), { rootMargin: "-40% 0px -55% 0px" });
    links.forEach((_, id) => { const el = $(id); if (el) spy.observe(el); });
  }
})();
