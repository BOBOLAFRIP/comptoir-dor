/* Formulaire de demande de rendez-vous (accueil et page Contact).
   Site HTML : la demande est envoyée par WhatsApp ou par e-mail depuis le téléphone ou la messagerie du client.
   Version WordPress : envoi direct par e-mail depuis le serveur (voir functions.php du thème). */
(function () {
  const D = window.CDO;
  const $ = (s, r = document) => r.querySelector(s);
  const auj = new Date().toLocaleDateString("sv-SE");
  D.boutiques.forEach(b => { if (b.bientot && b.ouvertureDate && auj >= b.ouvertureDate) b.bientot = false; });
  const soon = b => b.ouverture ? `Ouverture ${/^\d/.test(b.ouverture) ? "le" : "en"} ${b.ouverture.toLowerCase()}` : "Ouverture prochaine";
  const form = $("#rdv-form");
  if (form) {
    const params = new URLSearchParams(location.search);
    const sel = $("#f-boutique");
    // Les boutiques pas encore ouvertes restent réservables (pré-réservation), avec leur mention d'ouverture.
    sel.innerHTML = `<option value="">Indifférent</option>` + D.boutiques.map(b => `<option value="${b.slug}">${b.nom}${b.bientot ? ` (${soon(b).toLowerCase()})` : ""}</option>`).join("");
    if (params.get("boutique")) sel.value = params.get("boutique");
    // Date au plus tôt : aujourd'hui, ou le jour d'ouverture pour une boutique qui n'a pas encore ouvert.
    const dateIn = $("#f-date");
    const majDateMin = () => {
      const b = D.boutiques.find(x => x.slug === sel.value);
      dateIn.min = b && b.bientot && b.ouvertureDate > auj ? b.ouvertureDate : auj;
      if (dateIn.value && dateIn.value < dateIn.min) dateIn.value = dateIn.min;
    };
    sel.addEventListener("change", majDateMin);
    majDateMin();
    const sujet = params.get("sujet");
    if (sujet) $("#f-sujet").value = sujet;
    // Arrivée par un lien vers le formulaire : on y descend une fois la page (et le calendrier) chargés
    if (location.hash === "#rdv-form") { const go = () => form.scrollIntoView({ block: "start", behavior: "instant" }); addEventListener("load", () => { go(); setTimeout(go, 800); }); }
    const ouv = D.boutiques.find(b => b.slug === params.get("ouverture"));
    if (ouv) $("#f-message").value = `Bonjour, je souhaite être prévenu(e) de l'ouverture de la boutique de ${ouv.nom}.`;
    const prod = D.produits.find(p => p.ref === params.get("produit"));
    if (prod) $("#f-message").value = `Bonjour, je souhaite réserver ${params.get("qte") || 1} × ${prod.nom}.`;
    // Bijou choisi sur la page « Bijoux en boutique » (bijoux.js)
    const bijou = (params.get("bijou") || "").slice(0, 120);
    if (bijou) $("#f-message").value = `Bonjour, je souhaite voir et essayer ce bijou en boutique : ${bijou}.`;
    // V2 · liste venant de l'outil « Valeur de vos pièces » : pieces=id:qte,id:qte
    const pcs = (params.get("pieces") || "").split(",").map(s => s.split(":")).map(([id, n]) => [(D.pieces || []).find(p => p.id === id), parseInt(n) || 0]).filter(([p, n]) => p && n > 0);
    if (pcs.length) $("#f-message").value = `Bonjour, je souhaite faire estimer les pièces suivantes : ${pcs.map(([p, n]) => `${n} × ${p.nom}`).join(", ")}.`;
    /* V2 · Site HTML (sans serveur) : la demande est envoyée par WhatsApp ou par e-mail,
       depuis le téléphone ou la messagerie du client.
       Version WordPress (window.CDO_ENVOI) : la demande part directement par e-mail depuis le serveur,
       comme le formulaire Divi de l'ancien site ; WhatsApp / e-mail restent proposés si l'envoi échoue. */
    const ENVOI = window.CDO_ENVOI;
    const debut = Date.now();
    const bouton = form.querySelector('button[type="submit"]');
    if (ENVOI) {
      if (bouton) bouton.textContent = "Envoyer ma demande";
      // Champ piège invisible : les robots le remplissent, pas les visiteurs.
      form.insertAdjacentHTML("beforeend", '<input type="text" name="f-site" id="f-site" tabindex="-1" autocomplete="one-time-code" data-lpignore="true" data-1p-ignore data-form-type="other" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">');
    }
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      if (ENVOI) {
        if (bouton.disabled) return;
        const v = (id) => ($("#" + id) ? $("#" + id).value || "" : "").trim();
        const opt = (id) => { const s = $("#" + id); return s && s.options[s.selectedIndex] ? s.options[s.selectedIndex].text : ""; };
        const dateTxt = v("f-date") ? new Date(v("f-date") + "T12:00:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) + (opt("f-creneau") ? ", " + opt("f-creneau").toLowerCase() : "") : "";
        const fd = new FormData();
        Object.entries({ action: "cdo_rdv", nom: v("f-nom"), tel: v("f-tel"), email: v("f-email"), sujet: opt("f-sujet"), boutique: opt("f-boutique"),
          date: dateTxt, message: v("f-message"), "f-site": v("f-site"), t: String(Date.now() - debut), page: location.href.split("#")[0] }).forEach(([k, x]) => fd.append(k, x));
        const libelle = bouton.textContent;
        bouton.disabled = true; bouton.textContent = "Envoi en cours…";
        try {
          const r = await fetch(ENVOI, { method: "POST", body: fd, credentials: "same-origin" });
          const j = await r.json().catch(() => ({}));
          if (!r.ok || !j.success) throw new Error((j.data && j.data.message) || r.status);
          const ok = $(".form-ok");
          ok.innerHTML = `<p style="margin:0"><strong>Merci, votre demande est bien envoyée.</strong> Nous vous rappelons rapidement pour confirmer le rendez-vous.</p>`;
          ok.style.display = "block";
          ok.scrollIntoView({ block: "nearest", behavior: "smooth" });
          form.querySelectorAll("input:not([type=hidden]), textarea").forEach(c => { if (c.type === "checkbox" || c.type === "radio") c.checked = false; else if (c.id !== "f-site") c.value = ""; });
          bouton.textContent = "Demande envoyée";
          return;
        } catch (err) {
          bouton.disabled = false; bouton.textContent = libelle;
          window.CDO_RAISON_ECHEC = String(err && err.message || err);
          // Envoi impossible : on bascule sur WhatsApp / e-mail ci-dessous.
        }
      }
      const v = (id) => ($("#" + id).value || "").trim();
      const opt = (id) => { const s = $("#" + id); return s.options[s.selectedIndex] ? s.options[s.selectedIndex].text : ""; };
      const dateTxt = v("f-date") ? new Date(v("f-date") + "T12:00:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) : "";
      const lignes = [
        "Bonjour, je souhaite prendre rendez-vous.",
        `Nom : ${v("f-nom")}`, `Téléphone : ${v("f-tel")}`, v("f-email") ? `E-mail : ${v("f-email")}` : "",
        `Objet : ${opt("f-sujet")}`, `Boutique : ${opt("f-boutique")}`,
        dateTxt ? `Date souhaitée : ${dateTxt}, ${opt("f-creneau").toLowerCase()}` : "",
        v("f-message") ? `Message : ${v("f-message")}` : ""
      ].filter(Boolean);
      const txt = lignes.join("\n");
      const ok = $(".form-ok");
      ok.innerHTML = `<p style="margin:0 0 10px">${ENVOI ? "L'envoi automatique n'a pas fonctionné. Envoyez-nous votre demande en un clic :" + (window.CDO_RAISON_ECHEC ? `<br><small style="font-weight:400;opacity:.75">Détail : ${String(window.CDO_RAISON_ECHEC).replace(/[<>&]/g, "")}</small>` : "") :"Dernière étape : envoyez votre demande, nous vous confirmons le créneau rapidement."}</p>
        <div class="btn-row"><a class="btn btn-gold" href="https://wa.me/${D.site.whatsapp}?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">Envoyer par WhatsApp</a>
        <a class="btn btn-ghost" href="mailto:${D.site.email}?subject=${encodeURIComponent("Demande de rendez-vous – " + v("f-nom"))}&body=${encodeURIComponent(txt)}">Envoyer par e-mail</a></div>`;
      ok.style.display = "block";
      ok.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }
})();
