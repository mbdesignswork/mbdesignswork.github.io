/* Offline reader. Article markup and icon paths come only from bundled files. */
(() => {
  "use strict";

  const $ = selector => document.querySelector(selector);
  const root = document.documentElement;
  const reader = $("#reader");
  const search = $("#search");

  // Fixed 8 mm example. Keep the public demo independent of files and editor access.
  function mountTraceExample() {
    const box = reader.querySelector("[data-trace-demo]");
    if (!box) return;
    const get = id => box.querySelector("#trace-" + id);
    const amps = get("amps"), width = get("width"), copper = get("thickness");
    const apply = get("apply");
    let requestedWidth;
    function update() {
      const a = Number(amps.value), mm = Number(width.value), um = Number(copper.value);
      const section = (mm / 0.0254) * (um / 25.4);
      const factor = 0.048 * section ** 0.725;
      const rise = (a / factor) ** (1 / 0.44);
      const drop = a * 1.7241e-8 * (1 + 0.00393 * 5) * 0.008 / (mm * 1e-3 * um * 1e-6);
      const required = (a / (0.048 * 10 ** 0.44)) ** (1 / 0.725) * 0.0254 * 25.4 / um;
      requestedWidth = Math.ceil(required * 100) / 100;
      get("current-value").textContent = a.toFixed(1) + " A";
      get("width-value").textContent = mm.toFixed(2) + " mm";
      amps.setAttribute("aria-valuetext", get("current-value").textContent);
      width.setAttribute("aria-valuetext", get("width-value").textContent);
      get("strip").setAttribute("stroke-width", String(36 * mm));
      get("strip").setAttribute("stroke", rise > 10 ? "#f6b45c" : "#80d9c7");
      get("temp").textContent = rise > 100 ? "Outside model" : (25 + rise).toFixed(1) + " °C";
      get("drop").textContent = (1000 * drop).toFixed(2) + " mV";
      get("target").textContent = requestedWidth.toFixed(2) + " mm";
      const outside = requestedWidth > Number(width.max);
      apply.disabled = outside;
      apply.textContent = outside ? "Target exceeds slider range" : requestedWidth < Number(width.min) ? "Try 0.10 mm" : "Try target width";
      get("verdict").textContent = rise > 100 ? "Above the model range" :
        rise > 10 ? "Above the 35 °C target" : "At or below the 35 °C target in this example";
    }
    box.addEventListener("input", update);
    apply.addEventListener("click", () => {
      width.value = String(Math.max(requestedWidth, Number(width.min)));
      update();
    });
    get("reset").addEventListener("click", () => {
      amps.value = amps.defaultValue;
      width.value = width.defaultValue;
      copper.value = "35";
      update();
    });
    update();
  }


  const browse = $("#browse");
  const query = $("#query");
  const matches = $("#matches");
  const paths = {
    home: "M3 10 12 3l9 7v11h-6v-7H9v7H3Z",
    start: "M5 4h10a3 3 0 0 1 3 3v13H6a3 3 0 0 1-3-3V6a2 2 0 0 1 2-2Zm-2 13a3 3 0 0 1 3-3h12M8 8h5",
    wire: "M5 9V4h6M5 15v5h14v-4m0-6V4h-3M3 9h4v6H3zm14 1h4v6h-4Z",
    board: "M3 3h18v18H3z M6 6h2v2H6zM16 16h2v2h-2zM8 7h4l5 5v4M3 13h4l4 4v4",
    check: "M5 12l4 4 11-11M21 12a9 9 0 1 1-9-9h2",
    signal: "M2 12h4l3-8 5 16 3-8h5",
    output: "M5 3h10l4 4v14H5zm9 0v5h5M9 12h6m-6 4h4",
    help: "M4 21V5l8-2 8 2v16l-8-2zM12 3v16",
    search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6",
    menu: "M3 6h18M3 12h18M3 18h18",
    close: "M5 5l14 14M19 5 5 19",
    keyboard: "M2 5h20v14H2zM6 9h.2M10 9h.2M14 9h.2M18 9h.2M6 12h.2M10 12h.2M14 12h.2M18 12h.2M8 15h8",
    moon: "M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z",
    sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M20 4l-1.5 1.5m-13 13L4 20",
    next: "M3 12h17m-7-7 7 7-7 7",
    back: "M21 12H4m7-7-7 7 7 7",
    up: "M12 21V3M5 10l7-7 7 7",
    right: "m9 5 7 7-7 7",
    print: "M6 8V3h12v5M6 18H3V8h18v10h-3M6 14h12v7H6Zm11-3h1",
    component: "M6 6h12v12H6zM9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3M9 9h6v6H9Z",
    outline: "M3 3h4v4H3zm14 0h4v4h-4zM3 17h4v4H3zm14 0h4v4h-4zM7 5h10m2 2v10M5 7v10m2 2h10",
    route: "M8 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm14-10a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM5 14V8l3-3h5m6 5v6l-3 3h-5",
    box: "M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5m-9 5v10M8 4l9 5",
    folder: "M3 6V4h6l2 3h10v13H3zM3 10h18"
  };
  const icon = name => `<svg class="glyph" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
  const pages = new Map();
  const clean = s => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const slug = s => clean(s).replaceAll(" ", "-");
  const index = [];
  const shortcut = $(".shortcut");

  function theme(mode) {
    root.dataset.theme = mode;
    const dark = mode === "dark";
    $("#theme").innerHTML = icon(dark ? "sun" : "moon");
    $("#theme").title = `Use ${dark ? "light" : "dark"} theme`;
    $("#theme").setAttribute("aria-label", $("#theme").title);
  }

  let preference;
  try { preference = localStorage.getItem("vc-guide-theme"); } catch {}
  theme(preference === "dark" || preference === "light" ? preference :
    matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  $("#theme").onclick = () => {
    theme(root.dataset.theme === "light" ? "dark" : "light");
    try { localStorage.setItem("vc-guide-theme", root.dataset.theme); } catch {}
  };

  $("#find").insertAdjacentHTML("afterbegin", icon("search"));
  $("#find").setAttribute("aria-label", "Search the guide");
  shortcut.insertAdjacentHTML("afterbegin", icon("keyboard"));
  shortcut.setAttribute("aria-label", "Keyboard shortcuts");
  $("#menu").innerHTML = icon("menu");
  $(".input-wrap").insertAdjacentHTML("afterbegin", icon("search"));
  for (const dialog of [browse, search]) {
    const close = dialog.querySelector(".close");
    close.innerHTML = icon("close");
    close.onclick = () => dialog.close();
    dialog.addEventListener("click", e => {
      const b = dialog.getBoundingClientRect();
      if (e.target.closest("a") || e.clientX < b.left || e.clientX > b.right ||
         e.clientY < b.top || e.clientY > b.bottom) dialog.close();
    });
  }

  // Build the search index from the same headings and text that readers see.
  function prepare(page, group) {
    pages.set(page.id, page);
    page.group = group;
    page.headings = [];
    const temp = document.createElement("template");
    temp.innerHTML = page.body;
    let entry = { page, id: page.id, title: page.title, text: page.summary };
    index.push(entry);
    for (const node of temp.content.children) {
      if (node.tagName === "H2") {
        const title = node.textContent;
        node.id ||= slug(title);
        node.tabIndex = -1;
        const id = page.id + "/" + node.id;
        page.headings.push({ title, id });
        entry = { page, id, title, text: "" };
        index.push(entry);
        const link = document.createElement("a");
        link.href = "#" + id;
        link.textContent = title;
        node.replaceChildren(link);
      } else {
        const copy = node.cloneNode(true);
        copy.querySelectorAll("li,td,th,tr,p,br").forEach(n => n.after(" "));
        entry.text += " " + copy.textContent;
      }
    }
    page.body = temp.innerHTML;
  }

  let nav = `<a href="#home">${icon("home")} Overview</a>`;
  for (const group of window.VCTopics) {
    nav += `<h2>${icon(group.icon)} ${group.name}</h2>`;
    for (const page of group.pages) {
      prepare(page, group.name);
      nav += `<a href="#${page.id}">${page.label || page.title}</a>`;
    }
  }
  for (const element of document.querySelectorAll("nav")) element.innerHTML = nav;
  const menu = $("#menu");
  function revealItem(nav) {
    const active = nav.querySelector("[aria-current]");
    if (!active) return;
    const box = active.getBoundingClientRect();
    const container = nav === $("#topics") ? nav : browse;
    if (box.bottom > innerHeight - 20 || box.top < 70) {
      container.scrollTop += box.top - innerHeight * .42;
    }
  }
  menu.onclick = () => {
    menu.setAttribute("aria-expanded", "true");
    browse.showModal();
    revealItem($("#browse nav"));
  };
  browse.onclose = () => menu.setAttribute("aria-expanded", "false");
  matchMedia("(min-width:961px)").onchange = e => {
    if (e.matches && browse.open) browse.close();
  };

  function home() {
    const tasks = [
      ["projects", "folder", "Open or move a project", "Choose the right file and keep its linked sheets."],
      ["components", "component", "Find a component", "Browse libraries or search SamacSys."],
      ["schematic", "wire", "Wire a schematic", "Connect pins and name signals across sheets."],
      ["board-shape", "outline", "Define a board outline", "Set the perimeter and check the finished edge."],
      ["routing", "route", "Route tracks and vias", "Set a width, change layers and check copper."],
      ["checks", "check", "Run ERC and DRC", "Find open connections and rule violations."],
      ["solidcraft", "box", "Design around a PCB", "Start an assembly or check a case in SolidCraft."],
      ["plots", "output", "Prepare fabrication files", "Plot Gerbers, drills and assembly positions."]
    ];
    return `<div class="home">
      <section class="hero">
        <h1>ViaCraft user guide</h1>
        <p>Start with a practice circuit or bring in an existing design. Follow it from schematic to board, enclosure and fabrication files.</p>
        <div class="actions"><a href="#start">Get started ${icon("next")}</a><a href="#board-shape">Board shape</a></div>
        <img src="board-view.svg" alt="Illustration of a timer board" width="480" height="274">
      </section>
      <h2>Common tasks</h2>
      <div class="task-list">${tasks.map(([id, image, title, hint]) =>
        `<a class="task" href="#${id}"><span class="task-icon">${icon(image)}</span><span><strong>${title}</strong><small>${hint}</small></span>${icon("right")}</a>`).join("")}</div>
      <h2>Try an example</h2>
      <div class="examples">
        <a class="example" href="#filter/timer555"><span><strong>Find five ground pads</strong><small>Use PCB Filter on the Timer555 board, then narrow the search to U1.</small></span>${icon("next")}</a>
        <a class="example" href="#lab/proberc"><span><strong>Miss a reading by 1 ms</strong><small>Run two sensor traces on ProbeRC and compare the output at 315 ms.</small></span>${icon("next")}</a>
      </div>
      <footer>This guide covers ViaCraft for Windows. Press <kbd>/</kbd> to search offline or browse the <a href="#shortcuts">keyboard shortcuts</a>. If a command is missing, see <a href="#troubleshooting">Troubleshooting</a>.</footer>
    </div>`;
  }

  const sequence = Array.from(pages.values());
  function article(page) {
    const n = sequence.indexOf(page);
    const previous = sequence[n - 1] || { id: "home", title: "Overview" };
    const next = sequence[n + 1] || { id: "home", title: "Overview" };
    const links = `<div class="outline">${page.headings.map(h => `<a href="#${h.id}">${h.title}</a>`).join("")}</div>`;
    return `<div class="reading">
      <article>
        <div class="crumb"><a href="#home">Guide</a> ${icon("right")} ${page.group}
          <button class="icon" title="Print this topic" aria-label="Print this topic" id="print">${icon("print")}</button>
        </div>
        <h1>${page.title}</h1>
        <p class="lead">${page.summary}</p>
        <details class="inline-toc"><summary>On this page</summary>${links}</details>
        ${page.body}
        <div class="pager">
          <a href="#${previous.id}"><small>${icon("back")} Previous</small>${previous.title}</a>
          <a href="#${next.id}" class="next"><small>Next ${icon("next")}</small>${next.title}</a>
        </div>
      </article>
      <aside class="contents" aria-label="On this page"><span class="contents-title">On this page</span>
        ${links}<a href="#${page.id}" class="back">${icon("up")} Back to top</a>
      </aside>
    </div>`;
  }

  let displayed;
  function setCurrent() {
    const headings = reader.querySelectorAll("h2[id]");
    let current = headings[0];
    for (const heading of headings) {
      if (heading.getBoundingClientRect().top > 128) break;
      current = heading;
    }
    if (innerHeight + scrollY >= root.scrollHeight - 2) current = headings[headings.length-1];
    for (const link of document.querySelectorAll(".outline a")) {
      if (current && link.hash === "#" + displayed + "/" + current.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
  function render() {
    const [id = "", section] = location.hash.slice(1).split("/");
    const page = pages.get(id);
    const key = page ? id : "home";
    if (key !== displayed) {
      displayed = key;
      document.title = page ? page.title + " · ViaCraft user guide" : "ViaCraft user guide";
      reader.innerHTML = page ? article(page) : home();
      mountTraceExample();
      for (const link of document.querySelectorAll("nav a")) {
        if (link.hash === "#" + key) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      }
      if (page) $("#print").onclick = () => window.print();
      revealItem($("#topics"));
    }
    const target = page && section ? Array.from(reader.querySelectorAll("h2[id]")).find(h => h.id === section) : null;
    const toc = $(".inline-toc");
    if (toc) toc.open = false;
    if (target) target.scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
    (target || reader).focus({ preventScroll: true });
    setCurrent();
  }
  window.addEventListener("hashchange", render);
  window.addEventListener("scroll", setCurrent, { passive: true });
  document.addEventListener("click", e => {
    const link = e.target.closest("a[href]");
    if (!link || !link.getAttribute("href").startsWith("#") || e.ctrlKey || e.shiftKey || e.altKey || e.metaKey) return;
    if (link.classList.contains("skip")) {
      e.preventDefault();
      reader.focus();
      return;
    }
    if (link.hash === location.hash) {
      e.preventDefault();
      render();
    }
  });

  // Search works on local files with no fetch, worker or external index.
  for (const entry of index) {
    entry.text = entry.text.trim().replace(/\s+/g, " ");
    entry.name = clean(entry.title);
    entry.pageName = clean(entry.page.title);
    entry.contents = clean(entry.text);
    entry.alias = entry.id === entry.page.id ? clean(entry.page.keywords || "") : "";
  }
  let selected = -1;
  function highlight(idx) {
    const options = Array.from(matches.children);
    if (selected >= 0 && options[selected]) options[selected].setAttribute("aria-selected", "false");
    selected = idx;
    if (idx < 0) {
      query.removeAttribute("aria-activedescendant");
      return;
    }
    options[idx].setAttribute("aria-selected", "true");
    options[idx].scrollIntoView({ block: "nearest" });
    query.setAttribute("aria-activedescendant", options[idx].id);
  }
  function searchLocal() {
    const text = clean(query.value);
    const words = text.split(" ").filter(w => !["how","do","i","to","the","a","an","in","with","my","and","on"].includes(w));
    const initial = ["start","board-shape","components","routing","filter","shortcuts"];
    const terms = words.length ? words : [text];
    const scored = [];
    for (const entry of index) {
      let score = 0;
      if (!text) score = initial.length - initial.indexOf(entry.id);
      if (!text && !initial.includes(entry.id)) continue;
      if (text) {
        for (const word of terms) {
          if (entry.name.includes(word)) score += 12;
          else if (entry.alias.includes(word)) score += 8;
          else if (entry.pageName.includes(word)) score += 5;
          else if (entry.contents.includes(word)) score++;
          else { score = 0; break; }
        }
        if (!score) continue;
        if (entry.name === text) score += 40;
        else if (entry.name.includes(text)) score += 12;
        if (entry.id === entry.page.id) score += 2;
        if (entry.contents.includes(text)) score += 3;
      }
      scored.push({ entry, score });
    }
    const rows = scored.sort((a,b) => b.score - a.score);
    matches.replaceChildren();
    selected = -1;
    $("#match-label").textContent = !text ? "Popular topics" : rows.length === 1 ? "1 result" : rows.length + " results";
    for (const [i, { entry }] of rows.entries()) {
      const link = document.createElement("a");
      link.href = "#" + entry.id;
      link.tabIndex = -1;
      link.id = "match-" + i;
      link.setAttribute("role", "option");
      link.setAttribute("aria-selected", "false");
      link.textContent = entry.page.id === entry.id ? entry.title : entry.page.title + "  ›  " + entry.title;
      const context = document.createElement("small");
      const location = entry.text.toLowerCase().indexOf(text);
      const start = location > 65 ? Math.max(0, entry.text.lastIndexOf(" ", location - 34)) : 0;
      context.textContent = (start ? "…" : "") + entry.text.slice(start, start + 108).trim() +
        (entry.text.length > start + 108 ? "…" : "");
      link.appendChild(context);
      matches.appendChild(link);
    }
    if (!rows.length) {
      const note = document.createElement("p");
      note.textContent = "Try a shorter term like “outline”, “layers”, “F8” or “Gerber”.";
      matches.appendChild(note);
    }
    matches.scrollTop = 0;
    highlight(rows.length ? 0 : -1);
  }
  function openSearch() {
    if (browse.open) browse.close();
    if (!search.open) search.showModal();
    query.value = "";
    query.focus();
    searchLocal();
  }
  $("#find").onclick = openSearch;
  query.addEventListener("input", searchLocal);
  query.addEventListener("keydown", e => {
    if (e.isComposing) return;
    if (e.key === "Escape") {
      e.preventDefault();
      search.close();
      return;
    }
    if (selected === -1) return;
    const count = matches.children.length;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      highlight((selected + (e.key === "ArrowDown" ? 1 : -1) + count) % count);
    } else if (e.key === "Enter") {
      e.preventDefault();
      matches.children[selected].click();
    }
  });
  document.addEventListener("keydown", e => {
    if (e.isComposing || e.altKey || e.repeat) return;
    if ((e.key === "/" && !search.open && !e.ctrlKey && !e.metaKey) ||
        ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
      e.preventDefault();
      openSearch();
    }
  });
  render();
})();
