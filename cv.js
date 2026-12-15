(function () {
  const S = window.SITE, C = S.cv;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const SITE_URL = "https://baharraihan.github.io/";
  document.title = S.name + " - CV"; // also the suggested PDF file name
  const sec = (title, html) => `<h2>${title}</h2>${html}`;
  const list = (a) => (a && a.length ? `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "");
  const linkedin = (S.social || []).find((s) => s.label === "LinkedIn" && s.url);
  const outlets = [...new Set((S.media || []).filter((m) => !m.sample && m.type === "Newspaper").map((m) => m.outlet))].slice(0, 5);

  document.getElementById("cv").innerHTML = `
    <h1>${esc(S.name)}</h1>
    <p class="headline">${esc(C.headline)}</p>
    <p>${esc(S.location)} | <span id="phoneLine" hidden></span>Email: <a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>
    <p>${linkedin ? `LinkedIn: <a href="${esc(linkedin.url)}">${esc(linkedin.url.replace(/^https?:\/\/(www\.)?/, ""))}</a> | ` : ""}Portfolio: <a href="${SITE_URL}">${SITE_URL.replace("https://", "")}</a></p>
    ${sec("Professional Summary", `<p>${esc(C.summary)}</p>`)}
    ${sec("Core Competencies", "<p>" + C.competencies.map(esc).join("; ") + "</p>")}
    ${sec("Professional Experience", S.experience.map((x) => `<h3>${esc(x.title)} | ${esc(x.org)}</h3><p>${esc(x.period)}</p>${x.points ? list(x.points) : `<p>${esc(x.text)}</p>`}`).join(""))}
    ${sec("Education", "<ul>" + S.education.map((e) => "<li><b>" + esc(e.title) + "</b>, " + esc(e.place) + ", " + esc(e.year) + (e.cgpa ? " (CGPA " + esc(e.cgpa) + ")" : "") + "</li>").join("") + "</ul>")}
    ${sec("Training and Certifications", list(S.training))}
    ${sec("Advocacy and Volunteer Experience", C.volunteering.map((v) => `<h3>${esc(v.title)}</h3>${list(v.points)}`).join(""))}
    ${sec("Awards and Honours", list(S.awards))}
    ${sec("Technical Skills", `<p>${esc(C.technical)}</p>`)}
    ${sec("Languages", `<p>${S.languages.map(esc).join(", ")}</p>`)}
    ${outlets.length ? sec("Media Recognition", `<p>Life and work featured by ${outlets.map(esc).join(", ")} and national television channels.</p>`) : ""}
    ${sec("References", "<p>Available on request.</p>")}`;

  // The phone number is typed for one download only: it is never saved in the site files.
  document.getElementById("phone").oninput = (e) => {
    const line = document.getElementById("phoneLine"), v = e.target.value.trim();
    line.hidden = !v;
    line.textContent = v ? "Phone: " + v + " | " : "";
  };
  const btn = document.getElementById("copyLink");
  btn.onclick = () => navigator.clipboard?.writeText(SITE_URL + "cv.html").then(() => (btn.textContent = "Copied"), () => (btn.textContent = SITE_URL + "cv.html"));
})();
