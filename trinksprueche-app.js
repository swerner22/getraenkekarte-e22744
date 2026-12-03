/*
 * Trinksprüche: Anzeige für alle Gäste, Bearbeiten nur für den Besitzer.
 *
 * Bearbeiten: trinksprueche.html mit  #bearbeiten  am Ende der Adresse öffnen.
 * Gespeichert wird direkt in der Datei trinksprueche.json im GitHub-Repository
 * (über einen persönlichen GitHub-Schlüssel, der nur im eigenen Browser liegt).
 */
(function () {
  const REPO = { owner: "swerner22", repo: "getraenkekarte-e22744", pfad: "trinksprueche.json", branch: "main" };
  const API = `https://api.github.com/repos/${REPO.owner}/${REPO.repo}/contents/${REPO.pfad}`;
  const SCHLUESSEL = "trinksprueche-github-token";

  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const zuBase64 = (str) => { const b = new TextEncoder().encode(str); let s = ""; b.forEach((x) => (s += String.fromCharCode(x))); return btoa(s); };
  const vonBase64 = (b64) => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\n/g, "")), (c) => c.charCodeAt(0)));

  const liste = $("#sprueche");
  const admin = $("#sprueche-admin");
  let sprueche = [];
  let sha = null;            // Version der Datei auf GitHub (nötig zum Speichern)
  let bearbeiteIndex = null; // null = neuer Spruch
  let speichertGerade = false; // verhindert doppelte Klicks während des Speicherns
  let hervorheben = null;      // Index des zuletzt verschobenen Spruchs
  let reihenfolgeOffen = false; // Pfeil-Verschiebungen, die noch nicht gespeichert sind
  let reihenfolgeTimer = null;
  const SAMMELZEIT = 1500;      // ms ohne weiteren Pfeil-Tipp, dann wird gespeichert

  const token = () => localStorage.getItem(SCHLUESSEL) || "";
  let modus = location.hash === "#bearbeiten"; // bleibt aktiv, auch wenn über das Menü navigiert wird
  const imBearbeitenModus = () => modus;

  // ---------- Anzeige ----------
  function anzeigen() {
    const edit = imBearbeitenModus() && token();
    if (!sprueche.length) {
      liste.innerHTML = `<p class="leer">Noch keine Trinksprüche – bald gibt's hier was zum Anstoßen!</p>`;
      return;
    }
    liste.innerHTML = sprueche.map((s, i) => `
      <figure class="spruch" data-i="${i}">
        <blockquote>${esc(s.text).replace(/\n/g, "<br>")}</blockquote>
        ${s.von ? `<figcaption>– ${esc(s.von)}</figcaption>` : ""}
        ${edit ? `<div class="spruch-aktionen">
            <button type="button" data-aktion="bearbeiten" data-i="${i}">Bearbeiten</button>
            <button type="button" data-aktion="loeschen" data-i="${i}" class="gefahr">Löschen</button>
            <span class="reihenfolge">
              <button type="button" data-aktion="hoch" data-i="${i}" class="pfeil" aria-label="Nach oben"${i === 0 ? " disabled" : ""}>▲</button>
              <button type="button" data-aktion="runter" data-i="${i}" class="pfeil" aria-label="Nach unten"${i === sprueche.length - 1 ? " disabled" : ""}>▼</button>
            </span>
          </div>` : ""}
      </figure>`).join("");
    if (hervorheben !== null) {
      const el = liste.children[hervorheben];
      if (el) { el.classList.add("bewegt"); setTimeout(() => el.classList.remove("bewegt"), 900); }
      hervorheben = null;
    }
  }

  async function ladenOeffentlich() {
    try {
      const r = await fetch(`trinksprueche.json?t=${Date.now()}`, { cache: "no-store" });
      if (!r.ok) throw new Error(r.status);
      sprueche = await r.json();
    } catch (e) {
      sprueche = [];
    }
    anzeigen();
  }

  // ---------- GitHub ----------
  async function gh(methode, body) {
    const r = await fetch(API + (methode === "GET" ? `?ref=${REPO.branch}&t=${Date.now()}` : ""), {
      method: methode,
      cache: "no-store",
      headers: { Authorization: `Bearer ${token()}`, Accept: "application/vnd.github+json" },
      body: body ? JSON.stringify(body) : undefined
    });
    if (!r.ok) {
      const t = await r.text().catch(() => "");
      const err = new Error(`GitHub ${r.status}`); err.status = r.status; err.text = t; throw err;
    }
    return r.json();
  }

  async function ladenAusGitHub() {
    const d = await gh("GET");
    sha = d.sha;
    sprueche = JSON.parse(vonBase64(d.content));
    anzeigen();
  }

  async function speichern(neueListe, nachricht) {
    speichertGerade = true;
    liste.classList.add("speichert");
    status("Speichere …");
    const body = {
      message: nachricht,
      content: zuBase64(JSON.stringify(neueListe, null, 2) + "\n"),
      sha,
      branch: REPO.branch
    };
    try {
      const d = await gh("PUT", body);
      sha = d.content.sha;
      sprueche = neueListe;
      anzeigen();
      status("✅ Gespeichert. Für Gäste in ca. 1–2 Minuten sichtbar.", "ok");
      hinweis("✅ Gespeichert");
      return true;
    } catch (e) {
      if (e.status === 409 || e.status === 422) {
        status("Die Datei wurde zwischenzeitlich geändert. Lade neu – bitte nochmals versuchen.", "fehler");
        await ladenAusGitHub().catch(() => {});
      } else if (e.status === 401 || e.status === 403) {
        status("Der GitHub-Schlüssel ist ungültig oder hat keine Schreibrechte.", "fehler");
      } else {
        status("Speichern fehlgeschlagen (" + (e.status || e.message) + ").", "fehler");
      }
      hinweis("⚠️ Nicht gespeichert", true);
      return false;
    } finally {
      speichertGerade = false;
      liste.classList.remove("speichert");
    }
  }

  // kurze Einblendung unten am Bildschirm (sichtbar, auch wenn man weiter unten in der Liste ist)
  function hinweis(text, fehler) {
    let t = document.getElementById("hinweis");
    if (!t) { t = document.createElement("div"); t.id = "hinweis"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = text; t.className = "sichtbar" + (fehler ? " fehler" : "");
    clearTimeout(t._timer); t._timer = setTimeout(() => (t.className = ""), fehler ? 4000 : 1600);
  }

  async function reihenfolgeSpeichern() {
    clearTimeout(reihenfolgeTimer); reihenfolgeTimer = null;
    if (!reihenfolgeOffen) return true;
    reihenfolgeOffen = false;
    const ok = await speichern(sprueche.slice(), "Reihenfolge der Trinksprüche geändert");
    if (!ok) await ladenAusGitHub().catch(() => {}); // auf gespeicherten Stand zurücksetzen
    return ok;
  }

  // Offene Verschiebungen speichern, bevor etwas anderes passiert
  async function offenesSpeichern() {
    if (reihenfolgeOffen) return reihenfolgeSpeichern();
    return true;
  }

  window.addEventListener("beforeunload", (e) => {
    if (reihenfolgeOffen || speichertGerade) { e.preventDefault(); e.returnValue = ""; }
  });

  // ---------- Bearbeiten-Bereich ----------
  function status(text, art) {
    const el = $("#admin-status");
    if (el) { el.textContent = text; el.className = "admin-status " + (art || ""); }
  }

  function formularLeeren() {
    bearbeiteIndex = null;
    $("#admin-text").value = "";
    $("#admin-von").value = "";
    $("#admin-speichern").textContent = "Spruch hinzufügen";
    $("#admin-abbrechen").hidden = true;
  }

  function adminZeichnen() {
    if (!imBearbeitenModus()) { admin.hidden = true; anzeigen(); return; }
    admin.hidden = false;

    if (!token()) {
      admin.innerHTML = `
        <h3>Trinksprüche bearbeiten</h3>
        <p>Einmalig deinen GitHub-Schlüssel eingeben. Er wird nur in diesem Browser gespeichert.</p>
        <form id="token-form">
          <input id="token-eingabe" type="password" autocomplete="off" placeholder="github_pat_…" required>
          <button type="submit">Anmelden</button>
        </form>
        <p id="admin-status" class="admin-status"></p>`;
      $("#token-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        localStorage.setItem(SCHLUESSEL, $("#token-eingabe").value.trim());
        try { await ladenAusGitHub(); adminZeichnen(); }
        catch (err) { localStorage.removeItem(SCHLUESSEL); status("Anmeldung fehlgeschlagen – Schlüssel prüfen (" + (err.status || err.message) + ").", "fehler"); }
      });
      anzeigen();
      return;
    }

    admin.innerHTML = `
      <h3>Trinksprüche bearbeiten</h3>
      <form id="admin-form">
        <label>Spruch<textarea id="admin-text" rows="3" required></textarea></label>
        <label>Von / Herkunft <small>(optional)</small><input id="admin-von" type="text"></label>
        <div class="admin-knoepfe">
          <button type="submit" id="admin-speichern">Spruch hinzufügen</button>
          <button type="button" id="admin-abbrechen" class="neutral" hidden>Abbrechen</button>
        </div>
      </form>
      <p id="admin-status" class="admin-status"></p>
      <p class="admin-fuss">
        <button type="button" id="admin-beenden" class="link">Bearbeiten beenden</button> ·
        <button type="button" id="admin-abmelden" class="link">Abmelden (Schlüssel aus diesem Browser löschen)</button>
      </p>`;

    $("#admin-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!(await offenesSpeichern())) return;
      const eintrag = { text: $("#admin-text").value.trim(), von: $("#admin-von").value.trim() };
      if (!eintrag.text) return;
      const neu = sprueche.slice();
      let msg;
      if (bearbeiteIndex === null) { neu.push(eintrag); msg = "Trinkspruch hinzugefügt"; }
      else { neu[bearbeiteIndex] = eintrag; msg = "Trinkspruch geändert"; }
      if (await speichern(neu, msg)) formularLeeren();
    });
    $("#admin-abbrechen").addEventListener("click", () => { formularLeeren(); status(""); });
    $("#admin-beenden").addEventListener("click", async () => {
      if (!(await offenesSpeichern())) return;
      modus = false; history.replaceState(null, "", location.pathname); adminZeichnen();
    });
    $("#admin-abmelden").addEventListener("click", async () => {
      if (!(await offenesSpeichern())) return;
      localStorage.removeItem(SCHLUESSEL); adminZeichnen(); ladenOeffentlich();
    });
    anzeigen();
  }

  liste.addEventListener("click", async (e) => {
    const b = e.target.closest("button[data-aktion]");
    if (!b || speichertGerade) return;
    const i = +b.dataset.i;
    if (b.dataset.aktion === "hoch" || b.dataset.aktion === "runter") {
      const j = b.dataset.aktion === "hoch" ? i - 1 : i + 1;
      if (j < 0 || j >= sprueche.length) return;
      // sofort in der Liste verschieben, gespeichert wird gesammelt (eine Veröffentlichung statt vieler)
      [sprueche[i], sprueche[j]] = [sprueche[j], sprueche[i]];
      if (bearbeiteIndex === i) bearbeiteIndex = j; else if (bearbeiteIndex === j) bearbeiteIndex = i;
      hervorheben = j;
      anzeigen();
      const neuerKnopf = liste.querySelector(`button[data-aktion="${b.dataset.aktion}"][data-i="${j}"]`);
      if (neuerKnopf && !neuerKnopf.disabled) neuerKnopf.focus({ preventScroll: true });
      reihenfolgeOffen = true;
      status("Reihenfolge geändert – wird gleich gespeichert …");
      hinweis("↕ Wird gleich gespeichert …");
      clearTimeout(reihenfolgeTimer);
      reihenfolgeTimer = setTimeout(reihenfolgeSpeichern, SAMMELZEIT);
      return;
    }
    if (b.dataset.aktion === "bearbeiten") {
      bearbeiteIndex = i;
      $("#admin-text").value = sprueche[i].text;
      $("#admin-von").value = sprueche[i].von || "";
      $("#admin-speichern").textContent = "Änderung speichern";
      $("#admin-abbrechen").hidden = false;
      status("");
      admin.scrollIntoView({ behavior: "smooth", block: "start" });
      $("#admin-text").focus({ preventScroll: true });
    } else if (b.dataset.aktion === "loeschen") {
      if (!confirm(`Diesen Spruch wirklich löschen?\n\n„${sprueche[i].text}“`)) return;
      if (!(await offenesSpeichern())) return;
      const neu = sprueche.filter((_, k) => k !== i);
      if (await speichern(neu, "Trinkspruch gelöscht") && bearbeiteIndex !== null) formularLeeren();
    }
  });

  async function start() {
    if (token()) { // Besitzer-Gerät: aktuellen Stand direkt von GitHub (die öffentliche Seite hinkt 1–2 Min. hinterher)
      try { await ladenAusGitHub(); } catch (e) { await ladenOeffentlich(); }
    } else {
      await ladenOeffentlich();
    }
    adminZeichnen();
    if (modus) document.getElementById("trinksprueche").scrollIntoView();
  }

  window.addEventListener("hashchange", () => { if (location.hash === "#bearbeiten" && !modus) { modus = true; start(); } });
  start();
})();
