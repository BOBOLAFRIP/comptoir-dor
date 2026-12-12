/* Formulaire de demande de rendez-vous (accueil et page Contact).
   Le site n'a pas de serveur : la demande est envoyée par WhatsApp ou par e-mail
   depuis le téléphone ou la messagerie du client (WP : remplacé par Contact Form 7). */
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
    // V2 · liste venant de l'outil « Valeur de vos pièces » : pieces=id:qte,id:qte
    const pcs = (params.get("pieces") || "").split(",").map(s => s.split(":")).map(([id, n]) => [(D.pieces || []).find(p => p.id === id), parseInt(n) || 0]).filter(([p, n]) => p && n > 0);
    if (pcs.length) $("#f-message").value = `Bonjour, je souhaite faire estimer les pièces suivantes : ${pcs.map(([p, n]) => `${n} × ${p.nom}`).join(", ")}.`;
    /* V2 · Le site n'a pas de serveur : la demande est envoyée par WhatsApp ou par e-mail,
       depuis le téléphone ou la messagerie du client (WP : remplacé par l'envoi de Contact Form 7). */
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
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
      ok.innerHTML = `<p style="margin:0 0 10px">Dernière étape : envoyez votre demande, nous vous confirmons le créneau rapidement.</p>
        <div class="btn-row"><a class="btn btn-gold" href="https://wa.me/${D.site.whatsapp}?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">Envoyer par WhatsApp</a>
        <a class="btn btn-ghost" href="mailto:${D.site.email}?subject=${encodeURIComponent("Demande de rendez-vous – " + v("f-nom"))}&body=${encodeURIComponent(txt)}">Envoyer par e-mail</a></div>`;
      ok.style.display = "block";
      ok.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }
})();
