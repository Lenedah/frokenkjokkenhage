/* Delingsknapper. Ingen kode eller data fra andre nettsteder lastes inn.
   Dette scriptet skrur bare på "Del" (enhetens egen delingsmeny, der den finnes,
   f.eks. på mobil) og "Kopier lenke" (vises når "Del" ikke finnes, f.eks. på pc). */
(function () {
  var boks = document.querySelector(".del-side");
  if (!boks) return;
  var kanon = document.querySelector('link[rel="canonical"]');
  var url = kanon ? kanon.href : location.href;
  var tekst = boks.getAttribute("data-tekst") || "";
  var melding = boks.querySelector(".del-melding");

  function si(t) {
    melding.textContent = t;
    setTimeout(function () { if (melding.textContent === t) melding.textContent = ""; }, 3000);
  }

  var mobil = boks.querySelector('[data-del="mobil"]');
  if (mobil && navigator.share) {
    mobil.hidden = false;
    var kopierKnapp = boks.querySelector('[data-del="kopier"]');
    if (kopierKnapp) kopierKnapp.remove();
    mobil.addEventListener("click", function () {
      navigator.share({ title: document.title, text: tekst, url: url }).catch(function () {});
    });
  }

  var kopier = boks.querySelector('[data-del="kopier"]');
  if (kopier) {
    kopier.hidden = false;
    kopier.addEventListener("click", function () {
      function reserve() {
        var t = document.createElement("textarea");
        t.value = url; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
        document.body.appendChild(t); t.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(t);
        si(ok ? "Lenke kopiert" : "Kunne ikke kopiere. Kopier adressen fra adressefeltet.");
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () { si("Lenke kopiert"); }, reserve);
      } else { reserve(); }
    });
  }
})();
