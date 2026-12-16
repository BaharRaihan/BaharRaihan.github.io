(function () {
  const S = window.SITE;
  document.documentElement.classList.add("js");
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const link = (u) => (/^https?:\/\//.test(u) ? u : "#");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Sample (placeholder) items show only on your own computer or with ?demo=1
  const demo = ["localhost", "127.0.0.1"].includes(location.hostname) || /[?&]demo=1/.test(location.search);
  const real = (l) => (l || []).filter((x) => demo || !x.sample);
  const sampleTag = (x) => (x.sample ? `<span class="sample">Sample</span>` : "");
  document.title = S.brand.appName + " | " + S.name;
  if ("serviceWorker" in navigator && location.protocol.startsWith("http") && !demo) navigator.serviceWorker.register("sw.js").catch(() => {});
  if (demo) $("demoBar").hidden = false;

  const media = real(S.media).slice().sort((a, b) => String(b.iso || "").localeCompare(String(a.iso || "")));
  const groups = [
    ["Newspapers", media.filter((m) => m.type === "Newspaper")],
    ["Television", media.filter((m) => m.type === "TV")],
    ["Online video", media.filter((m) => m.type !== "Newspaper" && m.type !== "TV")]
  ].filter(([, l]) => l.length);
  const pal = ["#b8502b", "#0b3c8c", "#0f4c3a", "#8a5a09", "#6d28d9", "#0e7490"];
  const names = [...new Set(media.map((m) => m.outlet))];
  const color = (n) => ((S.outlets || {})[n] || {}).color || pal[names.indexOf(n) % pal.length];
  const mins = (s) => Math.floor(+s / 60) + ":" + String(+s % 60).padStart(2, "0");
  const thumb = (id, title, dur) => `<button class="thumb" data-v="${esc(id)}" aria-label="Play: ${esc(title)}" style="background-image:url('https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg')"><span>▶</span>${dur ? `<em>${mins(dur)}</em>` : ""}</button>`;
  const news = (m) => `<article class="news" style="--c:${esc(color(m.outlet))}"><div class="m"><b>${esc(m.outlet)}</b><span>${esc(m.date || "")}</span></div><h4>${esc(m.title)}</h4>${m.video ? thumb(m.video, m.title, m.dur) : ""}${m.url ? `<a href="${esc(link(m.url))}" target="_blank" rel="noopener">${m.video ? "Open on YouTube ↗" : "Read the story →"}</a>` : ""}</article>`;

  const quotes = real(S.quotes), others = real(S.others), ach = real(S.achievements);
  const posts = real(S.posts);
  const vid = real(S.videos).find((v) => v.id);
  const pics = real(S.gallery).filter((p) => p.src);
  const socials = (S.social || []).filter((s) => s.url);
  const social = (name) => socials.find((s) => s.label.startsWith(name));
  const tvCount = new Set(media.filter((m) => m.type === "TV").map((m) => m.outlet)).size;
  const heroes = (S.heroImages && S.heroImages.length ? S.heroImages : [S.photo]).filter(Boolean).map((h) => (typeof h === "string" ? { src: h } : h));
  const w = S.work;
  const cols = ["#0f4c3a", "#b8502b", "#1d4e89", "#a86f0c"];
  const head = (kicker, title, text, extra = "") => `<div class="head ${extra} rv"><div class="kicker">${kicker}</div><h2>${title}</h2>${text ? `<p>${text}</p>` : ""}</div>`;
  const project = (x) => `<div class="card rv">${x.year ? `<span class="yr">${esc(x.year)}</span>` : ""}<b>${esc(x.title)}${sampleTag(x)}</b><p>${esc(x.text)}</p>${x.link ? `<a href="${esc(link(x.link))}" target="_blank" rel="noopener">Learn more ↗</a>` : ""}</div>`;
  const followBtns = ["Facebook", "YouTube", "Instagram"].map(social).filter(Boolean).map((s) => `<a class="btn ghost sm" href="${esc(link(s.url))}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join("");
  const supportOn = S.support && S.support.enabled;

  $("top").innerHTML = `
<section class="hero"><div class="wrap">
  <div>
    <div class="kicker">${esc(S.brand.subtitle)}</div>
    <h1>${esc(S.name)}</h1>
    <p class="roles">${esc(S.roles)}</p>
    <blockquote>“${esc(S.headline)}”</blockquote>
    <p class="intro">${esc(S.intro)}</p>
    <div class="cta"><a class="btn" href="#story">Read my story</a><a class="btn ghost" href="#speaking">Invite me to speak</a></div>
  </div>
  <div class="visual">
    <div class="deck" id="heroPhoto">${heroes.map((h) => `<div class="pcard" role="img" aria-label="${esc(S.name)}" style="background-image:url('${esc(h.src)}');${h.pos ? `background-position:${esc(h.pos)}` : ""}"></div>`).join("")}</div>
    ${heroes.length > 1 ? `<div class="hdots" id="hdots"></div>` : ""}
  </div>
</div>
<div class="wrap"><div class="paths">
  <a class="path" href="#story"><i>✦</i><b>Find motivation</b><span>The journey, the obstacles and the words that kept me going.</span></a>
  <a class="path" href="#speaking"><i>✉</i><b>Invite me</b><span>As a motivational speaker or guest at your programme.</span></a>
  <a class="path" href="#support"><i>♡</i><b>Support or partner</b><span>Give willingly, or propose a social project to do together.</span></a>
  <a class="path" href="cv.html"><i>▤</i><b>View my CV</b><span>For employers and organisations: open, print or save as PDF.</span></a>
</div></div></section>
${names.length ? `<div class="strip" aria-label="Covered by"><div class="t">${names.concat(names, names, names).map((o) => `<span>${esc(o)}</span>`).join("")}</div></div>` : ""}

<section class="s" id="story"><div class="wrap two">
  <div class="sticky">
    ${head("My story", "A life rebuilt, one step at a time.", "")}
    ${S.about.map((p) => `<p style="margin-bottom:14px">${esc(p)}</p>`).join("")}
    <div class="stats"><div class="stat"><b>${new Date().getFullYear() - 2004}</b><span>years since 2004</span></div><div class="stat"><b>${media.length}</b><span>media reports</span></div><div class="stat"><b>${tvCount}</b><span>TV channels</span></div><div class="stat"><b>${(S.awards || []).length}</b><span>awards and honours</span></div></div>
  </div>
  <div>${S.chapters.map((c, i) => `<article class="chapter rv" style="--c:${cols[i % 4]}"><i>${i + 1}</i><small>${esc(c.tag)}</small><h3>${esc(c.title)}</h3>${c.pull ? `<p class="pull">“${esc(c.pull)}”</p>` : ""}${c.text.map((p) => `<p>${esc(p)}</p>`).join("")}${c.image ? `<figure><img src="${esc(c.image)}" alt="${esc(c.caption || c.title)}" loading="lazy">${c.caption ? `<figcaption>${esc(c.caption)}</figcaption>` : ""}</figure>` : ""}</article>`).join("")}</div>
</div></section>

<section class="s dark" id="speaking"><div class="wrap two">
  <div>
    ${head("Speaking and invitations", "Bring this story to your people.", "Schools, universities, organisations and community programmes are welcome to invite me.")}
    <div class="topics">${(S.speaking || []).map((t) => `<div class="topic rv"><b>${esc(t.title)}</b><span>${esc(t.text)}</span></div>`).join("")}</div>
  </div>
  <form class="invite rv" id="invite">
    <h3>Send a request</h3>
    <label>Your name<input name="name" required autocomplete="name"></label>
    <label>Your email<input name="email" type="email" required autocomplete="email"></label>
    <label class="full">Organisation<input name="org" autocomplete="organization"></label>
    <label>Request type<select name="type" id="reqType"><option>Speaking invitation</option><option>Social project proposal</option><option>Support or donation</option><option>Job or professional opportunity</option><option>Other</option></select></label>
    <label>Preferred date<input name="date" type="date"></label>
    <label class="full">Place or online<input name="place"></label>
    <label class="full">Your message<textarea name="message" required></textarea></label>
    <button class="btn clay full" type="submit">Send by email</button>
    <p class="note full" id="formNote">This opens your email app with the request filled in. Press send there and it reaches <b>${esc(S.email)}</b>.</p>
    <button type="button" class="btn ghost sm full" id="copyReq">No email app? Copy the request</button>
  </form>
</div></section>

<section class="s" id="thoughts"><div class="wrap">
  ${head("Thoughts", "What is on my mind.", "Reflections and small lessons, written as they come.")}
  ${posts.length ? `<div class="feed">${posts.map((p) => `<article class="post"><header><img src="${esc(S.photo)}" alt=""><div><b>${esc(S.name)}${sampleTag(p)}</b><small>${esc(p.date || "")}${p.place ? " · " + esc(p.place) : ""}</small></div></header><p>${esc(p.text)}</p>${p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy">` : ""}${p.link ? `<a class="more" href="${esc(link(p.link))}" target="_blank" rel="noopener">Open original ↗</a>` : ""}</article>`).join("")}</div>` : `<p>New writing will appear here. Until then, follow along below.</p>`}
  <div class="follow"><span>Follow my writing and videos:</span>${followBtns}</div>
</div></section>

${quotes.length ? `<section class="s alt" id="quotes"><div class="wrap">
  ${head("In my words", "Words of strength.", "", "center")}
  <div class="fader" id="qf">${quotes.map((q) => `<div class="item"><blockquote>“${esc(q.text)}”</blockquote><cite>${esc(q.source || S.name)}${q.date ? ", " + esc(q.date) : ""}</cite></div>`).join("")}</div>
  <div class="ctrl"><button class="round" id="qp" aria-label="Previous quote">←</button><button class="round" id="qn" aria-label="Next quote">→</button><button class="btn ghost sm" id="allQ">Read all ${quotes.length} quotes</button></div>
  <div class="grid3" id="qgrid" style="margin-top:34px" hidden>${quotes.map((q) => `<figure class="qcard"><blockquote>“${esc(q.text)}”</blockquote><cite>${esc(q.source || S.name)}${q.date ? ", " + esc(q.date) : ""}</cite></figure>`).join("")}</div>
  ${others.length ? `<h3 class="sub center">What colleagues say</h3><div class="grid3">${others.map((x) => `<figure class="qcard rv"><blockquote>“${esc(x.text)}”</blockquote><cite>${esc(x.source || "")}</cite></figure>`).join("")}</div>` : ""}
</div></section>` : ""}

${groups.length ? `<section class="s" id="media"><div class="wrap">
  ${head("In the media", "Seen across Bangladesh.", "Newspaper features and television reports about the journey.")}
  ${vid ? `<div class="featured rv">${thumb(vid.id, vid.title)}<div><div class="kicker">Featured video</div><h3>${esc(vid.title)}</h3><p style="color:var(--mut);margin-top:8px">${esc(vid.text || "")}</p></div></div>` : ""}
  <div class="tabs" id="tabs">${groups.map(([n, l], i) => `<button type="button" data-i="${i}" class="${i ? "" : "on"}">${n} (${l.length})</button>`).join("")}</div>
  <div class="grid3" id="newsGrid"></div>
  <div class="morewrap"><button class="btn ghost" id="moreNews"></button></div>
</div></section>` : ""}

<section class="s alt" id="work"><div class="wrap">
  ${head("Work and service", "What I do, and what I have built.", "")}
  <div class="now rv"><div class="kicker">Now · ${esc(w.since)}</div><h3>${esc(w.title)}, ${esc(w.org)}</h3><p>${esc(w.description)}</p></div>
  <div class="grid3">${real(S.works).map(project).join("")}</div>
  ${ach.length ? `<h3 class="sub">Recognition</h3><div class="grid3">${ach.map(project).join("")}</div>` : ""}
  <h3 class="sub">Education</h3><div class="grid3">${S.education.map((e) => `<div class="card"><span class="yr">${esc(e.year)}</span><b>${esc(e.title)}</b><p>${esc(e.place)}</p></div>`).join("")}</div>
  <div class="chips">${S.skills.map((s) => `<span>${esc(s)}</span>`).join("")}</div>
  <div class="follow"><a class="btn" href="cv.html">Open my full CV</a></div>
</div></section>

${pics.length ? `<section class="s" id="moments"><div class="wrap">
  ${head("Moments", "Photos from the journey.", esc(S.momentsText || ""))}
  <div class="mchips" id="mchips"></div>
  <div class="stage rv" id="stage" tabindex="0" aria-roledescription="slideshow" aria-label="Photos from the journey">
    <div class="mslides" id="mslides"></div>
    <div class="mcap" aria-live="polite"><span id="mcat"></span><b id="mtext"></b><em id="mnum"></em></div>
    <button type="button" class="marrow prev" aria-label="Previous photo">‹</button>
    <button type="button" class="marrow next" aria-label="Next photo">›</button>
    <i class="mbar" id="mbar"></i>
  </div>
  <div class="mstrip" id="mstrip"></div>
</div></section>` : ""}

<section class="s" id="support" style="padding-top:20px"><div class="wrap">
  ${head("Support and partnership", "If you wish to stand beside this work.", "Entirely optional. Your prayers and kindness already mean a great deal.")}
  <div class="give">
    <div class="card rv"><h3>♡ Give willingly</h3><p>A voluntary contribution towards my journey.</p>${supportOn ? `<button class="btn clay" id="supportLink">See ways to give</button>` : ""}</div>
    <div class="card rv"><h3>🤝 Do good together</h3><p>Propose a social or charitable project you would like me to take part in.</p><a class="btn" href="#speaking" id="propose">Send a proposal</a></div>
  </div>
</div></section>`;

  $("connect").innerHTML = `<div class="wrap">
  <h2>Let's build what is possible.</h2>
  <div class="links"><a href="mailto:${esc(S.email)}">${ICON.glyph("mail")}${esc(S.email)}</a>${socials.map((s) => `<a href="${esc(link(s.url))}" target="_blank" rel="noopener">${ICON.glyph(ICON.kind(s.label))}${esc(s.label)}</a>`).join("")}<a href="cv.html">${ICON.glyph("download")}Professional CV</a></div>
  <p class="fine">${esc(S.disclaimer)}</p>
  <div class="foot"><span>© ${new Date().getFullYear()} ${esc(S.name)}</span><a href="privacy.html">Privacy</a></div></div>`;

  // ---- menu
  const items = [["story", "Story"], ["speaking", "Speaking"], ["thoughts", "Thoughts"], ["quotes", "Quotes"], ["media", "Media"], ["work", "Work"], ["moments", "Moments"], ["support", "Support"]];
  $("menu").innerHTML = items.filter(([id]) => $(id)).map(([id, t]) => `<a href="#${id}">${t}</a>`).join("");
  const nav = $("nav"), burger = $("burger");
  const setMenu = (o) => { nav.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); burger.textContent = o ? "✕" : "☰"; };
  burger.onclick = () => setMenu(!nav.classList.contains("open"));
  $("menu").onclick = () => setMenu(false);
  const links = [...document.querySelectorAll("#menu a")];
  const onScroll = () => {
    nav.classList.toggle("solid", scrollY > 20);
    let cur = "";
    links.forEach((a) => { const s = document.querySelector(a.getAttribute("href")); if (s && s.getBoundingClientRect().top <= innerHeight * 0.35) cur = a.getAttribute("href"); });
    links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === cur));
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // ---- sliding pictures and quotes
  function rotator(els, dotsEl, ms, label, onShow) {
    let i = 0, t;
    const show = (n) => {
      i = (n + els.length) % els.length;
      els.forEach((e, k) => e.classList.toggle("on", k === i));
      if (dotsEl) [...dotsEl.children].forEach((d, k) => d.classList.toggle("on", k === i));
      if (onShow) onShow(i);
    };
    const restart = () => { clearInterval(t); if (els.length > 1 && !reduce) t = setInterval(() => { if (!document.hidden) show(i + 1); }, ms); };
    if (dotsEl) {
      dotsEl.innerHTML = els.map((_, k) => `<button type="button" aria-label="${label} ${k + 1}"></button>`).join("");
      dotsEl.onclick = (e) => { const k = [...dotsEl.children].indexOf(e.target.closest("button")); if (k >= 0) { show(k); restart(); } };
    }
    show(0); restart();
    return (d) => { show(i + d); restart(); };
  }
  // ---- photo deck: the front card leaves to one side, the pile behind gets smaller, then every card comes back
  (function deck() {
    const box = $("heroPhoto"), dots = $("hdots"), cards = [...box.children], n = cards.length;
    const away = ["translate(-125%,4%) rotate(-18deg)", "translate(125%,4%) rotate(18deg)", "translate(6%,-130%) rotate(10deg)"];
    let i = 0, timer;
    const show = (next) => {
      const to = (next + n) % n, back = to < i;
      i = to;
      cards.forEach((c, k) => {
        const d = k - i; // how far down the pile this card is; below zero means it has left
        c.style.transitionDelay = back && !reduce ? `${Math.max(0, n - 1 - k) * 90}ms` : "0ms";
        c.style.zIndex = d < 0 ? n + 1 : n - d;
        c.style.opacity = d < 0 ? 0 : 1;
        const tilt = d === 0 ? -1 : (k % 2 ? 1 : -1) * (2.5 + d * 0.7);
        c.style.transform = d < 0 ? away[k % away.length] : `translateY(${-d * 4}px) rotate(${tilt}deg)`;
        c.setAttribute("aria-hidden", d !== 0);
      });
      if (dots) [...dots.children].forEach((x, k) => x.classList.toggle("on", k === i));
    };
    const restart = () => { clearInterval(timer); if (n > 1 && !reduce) timer = setInterval(() => { if (!document.hidden) show(i + 1); }, 4500); };
    if (dots) {
      dots.innerHTML = cards.map((_, k) => `<button type="button" aria-label="Picture ${k + 1}"></button>`).join("");
      dots.onclick = (e) => { const k = [...dots.children].indexOf(e.target.closest("button")); if (k >= 0) { show(k); restart(); } };
    }
    // tap or swipe the picture to move on yourself
    let x0 = null;
    box.addEventListener("pointerdown", (e) => (x0 = e.clientX));
    box.addEventListener("pointerup", (e) => {
      if (x0 === null) return;
      show(e.clientX - x0 > 60 ? i - 1 : i + 1); x0 = null; restart();
    });
    show(0); restart();
  })();
  if (quotes.length) {
    const move = rotator([...document.querySelectorAll("#qf .item")], null, 8000, "Quote");
    $("qp").onclick = () => move(-1);
    $("qn").onclick = () => move(1);
    $("allQ").onclick = () => { const g = $("qgrid"); g.hidden = !g.hidden; $("allQ").textContent = g.hidden ? `Read all ${quotes.length} quotes` : "Hide the list"; };
  }

  // ---- media tabs
  if (groups.length) {
    let tab = 0, all = false;
    const draw = () => {
      const l = groups[tab][1];
      $("newsGrid").innerHTML = (all ? l : l.slice(0, 6)).map(news).join("");
      $("moreNews").hidden = all || l.length <= 6;
      $("moreNews").textContent = `Show all ${l.length}`;
    };
    $("tabs").onclick = (e) => {
      const b = e.target.closest("button[data-i]");
      if (!b) return;
      tab = +b.dataset.i; all = false;
      [...$("tabs").children].forEach((x) => x.classList.toggle("on", x === b));
      draw();
    };
    $("moreNews").onclick = () => { all = true; draw(); };
    draw();
  }

  // ---- click-to-play videos (nothing loads from YouTube until pressed)
  document.body.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-v]");
    if (!b) return;
    const f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(b.dataset.v) + "?autoplay=1";
    f.allow = "autoplay; encrypted-media; picture-in-picture"; f.allowFullscreen = true; f.title = "Video"; f.className = "player";
    b.replaceWith(f);
  });

  // ---- request form: builds an email on the visitor's own device; nothing is stored or sent by this site
  const form = $("invite");
  const request = () => {
    const d = Object.fromEntries(new FormData(form));
    return {
      subject: `${d.type} from ${d.name || "a visitor"}`,
      body: `Name: ${d.name}\nEmail: ${d.email}\nOrganisation: ${d.org}\nRequest: ${d.type}\nPreferred date: ${d.date}\nPlace: ${d.place}\n\n${d.message}`
    };
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    const r = request();
    location.href = `mailto:${S.email}?subject=${encodeURIComponent(r.subject)}&body=${encodeURIComponent(r.body)}`;
  };
  $("copyReq").onclick = () => {
    if (!form.reportValidity()) return;
    const r = request();
    navigator.clipboard?.writeText(`To: ${S.email}\nSubject: ${r.subject}\n\n${r.body}`).then(() => ($("copyReq").textContent = "Copied ✓ Now paste it into an email"), () => ($("copyReq").textContent = "Could not copy. Email " + S.email));
  };
  $("propose").onclick = () => { $("reqType").value = "Social project proposal"; };

  // ---- moments: a cinema-style stage with a filmstrip; the progress line moves on to the next photo
  if (pics.length) {
    const stage = $("stage"), slides = $("mslides"), strip = $("mstrip"), bar = $("mbar"), chips = $("mchips");
    const dlg = document.createElement("dialog");
    dlg.className = "lb";
    dlg.innerHTML = `<form method="dialog"><button class="x" aria-label="Close">✕</button></form><img alt=""><p></p>`;
    document.body.appendChild(dlg);
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    let list = pics, i = 0;
    const show = (next) => {
      const prev = i, n = list.length;
      i = (next + n) % n;
      [...slides.children].forEach((s, k) => { s.classList.toggle("on", k === i); s.classList.toggle("was", k === prev && k !== i); });
      [...strip.children].forEach((t, k) => t.classList.toggle("on", k === i));
      const p = list[i], t = strip.children[i];
      $("mcat").textContent = p.category || "";
      $("mtext").textContent = p.caption || "";
      $("mnum").textContent = `${i + 1} / ${n}`;
      strip.scrollTo({ left: t.offsetLeft - (strip.clientWidth - t.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
      bar.classList.remove("run"); void bar.offsetWidth; if (n > 1) bar.classList.add("run");
    };
    const load = (cat) => {
      list = cat ? pics.filter((p) => p.category === cat) : pics;
      slides.innerHTML = list.map((p) => `<div class="mslide"><i style="background-image:url('${esc(p.thumb || p.src)}')"></i><img loading="lazy" src="${esc(p.src)}" alt="${esc(p.caption || "")}"></div>`).join("");
      strip.innerHTML = list.map((p, k) => `<button type="button" aria-label="Photo ${k + 1}"><img loading="lazy" src="${esc(p.thumb || p.src)}" alt=""></button>`).join("");
      i = 0; show(0);
    };
    const cats = [...new Set(pics.map((p) => p.category).filter(Boolean))];
    if (cats.length > 1) {
      chips.innerHTML = ["All", ...cats].map((c, k) => `<button type="button" class="${k ? "" : "on"}">${esc(c)}</button>`).join("");
      chips.onclick = (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        [...chips.children].forEach((x) => x.classList.toggle("on", x === b));
        load(b === chips.firstElementChild ? "" : b.textContent);
      };
    }
    strip.onclick = (e) => { const k = [...strip.children].indexOf(e.target.closest("button")); if (k >= 0) show(k); };
    bar.addEventListener("animationend", () => show(i + 1));
    let x0 = null;
    stage.addEventListener("pointerdown", (e) => { x0 = e.target.closest("button") ? null : e.clientX; });
    stage.addEventListener("pointerup", (e) => {
      if (x0 === null) return;
      const d = e.clientX - x0; x0 = null;
      if (Math.abs(d) > 50) return show(d < 0 ? i + 1 : i - 1);
      const p = list[i];
      dlg.querySelector("img").src = p.src; dlg.querySelector("img").alt = p.caption || "";
      dlg.querySelector("p").textContent = p.caption || "";
      dlg.showModal();
    });
    stage.querySelector(".prev").onclick = () => show(i - 1);
    stage.querySelector(".next").onclick = () => show(i + 1);
    stage.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(i - 1); if (e.key === "ArrowRight") show(i + 1); });
    // play only while the visitor can see it
    if (window.IntersectionObserver) new IntersectionObserver(([x]) => stage.classList.toggle("off", !x.isIntersecting), { threshold: 0.3 }).observe(stage);
    load("");
  }

  // ---- support (quiet)
  if (supportOn) {
    const dlg = $("supportDlg");
    $("supportMsg").textContent = S.support.message;
    $("supportList").innerHTML = S.support.methods.map((m) => {
      const isUrl = /^https?:\/\//.test(m.value);
      const body = !m.value ? `<span style="color:var(--mut)">Details coming soon</span>` : isUrl ? `<a href="${esc(m.value)}" target="_blank" rel="noopener">${esc(m.value)}</a>` : `${esc(m.value)}<button data-c="${esc(m.value)}">Copy</button>`;
      return `<li><span class="pay" style="background:${esc(m.color || "#0f766e")}">${esc(m.icon || m.name[0])}</span><div><b>${esc(m.name)}</b>${body}</div></li>`;
    }).join("");
    $("supportLink").onclick = () => dlg.showModal();
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
      const c = e.target.dataset && e.target.dataset.c;
      if (c && navigator.clipboard) navigator.clipboard.writeText(c).then(() => (e.target.textContent = "Copied ✓"));
    });
  }

  // ---- gentle reveal
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.05 });
  document.querySelectorAll(".rv").forEach((e) => io.observe(e));
  if (location.hash && $(location.hash.slice(1))) $(location.hash.slice(1)).scrollIntoView();
})();
