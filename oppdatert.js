/* Viser "Siden er sist oppdatert: dd.mm.åååå" nederst i hovedteksten på hver side.
   Datoen hentes automatisk fra GitHub (siste gang filen ble endret), så den
   oppdaterer seg selv hver gang du endrer siden. */
(function () {
  var REPO = "Lenedah/frokenkjokkenhage";
  var el = document.querySelector(".sist-oppdatert");
  if (!el) return;
  var fil = el.getAttribute("data-fil");

  function vis(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return;
    var tekst = d.toLocaleDateString("nb-NO", {
      timeZone: "Europe/Oslo", day: "2-digit", month: "2-digit", year: "numeric"
    });
    el.textContent = "Siden er sist oppdatert: " + tekst;
  }

  var nokkel = "sistOppdatert:" + fil;
  try {
    var lagret = JSON.parse(sessionStorage.getItem(nokkel) || "null");
    if (lagret && Date.now() - lagret.t < 3600000) { vis(lagret.d); return; }
  } catch (e) {}

  fetch("https://api.github.com/repos/" + REPO + "/commits?per_page=1&path=" + encodeURIComponent(fil))
    .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
    .then(function (liste) {
      var iso = liste[0].commit.committer.date;
      vis(iso);
      try { sessionStorage.setItem(nokkel, JSON.stringify({ t: Date.now(), d: iso })); } catch (e) {}
    })
    .catch(function () { /* Hvis noe feiler, vises ingenting */ });
})();
