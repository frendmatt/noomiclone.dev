// noomiclone.dev: remembers the language a visitor picks, and closes the language list.
(function () {
  var KEY = "noomiclone-lang";
  document.addEventListener("click", function (e) {
    var link = e.target.closest ? e.target.closest("a[data-set-lang]") : null;
    if (link) {
      try { localStorage.setItem(KEY, link.getAttribute("data-set-lang")); } catch (err) { /* private mode */ }
    }
    var open = document.querySelectorAll("details.lang[open]");
    for (var i = 0; i < open.length; i++) if (!open[i].contains(e.target)) open[i].removeAttribute("open");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var open = document.querySelector("details.lang[open]");
    if (open) { open.removeAttribute("open"); open.querySelector("summary").focus(); }
  });
})();

// noomiclone.dev/?from=tiktok: the store buttons say the visitor came from TikTok, not just from the site, so the stores'
// reports can tell the places apart. The site's own links carry it on; nothing is stored on the visitor's device.
(function () {
  var m = location.search.match(/[?&]from=([a-z0-9-]{1,16})(?:&|$)/);
  if (!m) return;
  var links = document.querySelectorAll("a[href]");
  for (var i = 0; i < links.length; i++) {
    var a = links[i];
    if (/utm_source=website|ct=website-/.test(a.href))
      a.href = a.href.replace("utm_source=website", "utm_source=" + m[1])
        .replace("utm_source%3Dwebsite", "utm_source%3D" + m[1]).replace("ct=website-", "ct=" + m[1] + "-");
    else if (a.origin === location.origin && a.getAttribute("href")[0] !== "#" && !a.search) a.search = "?from=" + m[1];
  }
})();
