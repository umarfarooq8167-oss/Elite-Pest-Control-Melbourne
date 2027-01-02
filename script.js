(function () {
  var PHONE = "61410998932", S = window.SITE || {};
  var $ = function (q, r) { return (r || document).querySelector(q); };
  var all = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };
  window.dataLayer = window.dataLayer || [];
  function track(name, extra) { var o = { event: name, page: location.pathname }; for (var k in extra) o[k] = extra[k]; window.dataLayer.push(o); }

  // Google Tag Manager, only when an ID is set in settings.js
  if (/^GTM-[A-Z0-9]+$/.test(S.gtm || "")) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    var g = document.createElement("script"); g.async = true;
    g.src = "https://www.googletagmanager.com/gtm.js?id=" + S.gtm; document.head.appendChild(g);
  }

  // Licence number and suburbs from settings.js
  if (S.licence) all("[data-licence]").forEach(function (e) { e.textContent = " Pest control licence no. " + S.licence + "."; });
  var subs = (S.suburbs || "").split(",").map(function (x) { return x.trim(); }).filter(Boolean), sl = $("#suburbs");
  if (subs.length && sl) { sl.textContent = ""; subs.forEach(function (x) { var li = document.createElement("li"), pg = (S.suburbPages || {})[x];
    if (pg) { var a = document.createElement("a"); a.href = pg; a.textContent = x; li.appendChild(a); } else li.textContent = x;
    sl.appendChild(li); }); sl.hidden = false;
    var more = document.createElement("p"); more.className = "intro"; more.style.marginTop = "18px";
    more.innerHTML = '<a href="pest-control-areas-melbourne.html">See every suburb we cover</a>'; sl.parentNode.insertBefore(more, sl.nextSibling); }

  // Suburb links on a service page carry that service, so the suburb page opens on it (e.g. ?for=possum)
  var SV = {
    bee: ["bee-control-melbourne.html", "Bee Control", "Bees swarming at your home in {s}? Don’t spray them. Call now for 24/7 same-day service. We save the bees where possible and keep your family safe."],
    wasp: ["wasp-hornet-control-melbourne.html", "Wasp & Hornet Control", "Wasp nest at your home in {s}? Keep clear and don’t spray it. Call now for 24/7 same-day service. We find the nest, then treat and destroy it."],
    bedbugs: ["bed-bugs-fleas-cockroaches-silverfish-melbourne.html", "Bed Bugs, Fleas, Cockroaches & Silverfish", "Bites at night or cockroaches in the kitchen in {s}? Call now for 24/7 same-day service. We find where they’re hiding, treat it and show you how to keep them out."],
    rodent: ["rodent-control-melbourne.html", "Rodent Control", "Scratching in the roof or walls in {s}? Rats and mice can chew wiring and get into your food. Call now for 24/7 same-day service."],
    general: ["general-pest-control-melbourne.html", "General Pest Control", "Ants, spiders or flies taking over your home in {s}? Call now for 24/7 same-day service. We treat inside and out."],
    inspection: ["general-pest-inspection-melbourne.html", "General Pest Inspection", "Buying, selling or renting in {s}? Call us 24/7 to book. We check your property from the roof to the ground and tell you what we found."],
    bird: ["bird-proofing-melbourne.html", "Bird Proofing", "Birds nesting on your roof in {s}? Call us 24/7 to book. We block the spots where they land and nest, without harming them."],
    possum: ["possum-exclusion-melbourne.html", "Possum Removal", "Possums in the roof in {s}? They’re noisy at night, leave a bad smell and can damage insulation and wiring. Possums are protected native wildlife in Victoria, so we use humane methods that follow Victorian wildlife rules."]
  };
  var here = location.pathname.split("/").pop() || "index.html", svKey = "";
  for (var sk in SV) if (SV[sk][0] === here) svKey = sk;
  if (svKey) all("#suburbs a").forEach(function (a) { var u = a.getAttribute("href"); if (/^pest-control-/.test(u) && u.indexOf("?") < 0) a.setAttribute("href", u + "?for=" + svKey); });
  var fm = /[?&]for=([a-z]+)/.exec(location.search), sv = fm && SV.hasOwnProperty(fm[1]) && SV[fm[1]], h1 = $("h1");
  if (sv && /^pest-control-/.test(here) && h1 && /^Pest Control /.test(h1.textContent)) {
    var sub = h1.textContent.replace(/^Pest Control /, "");
    h1.textContent = sv[1] + " " + sub;
    document.title = sv[1] + " " + sub + " | Elite Pest Control Melbourne";
    var lead = $(".svc-top .lead"); if (lead) lead.textContent = sv[2].replace("{s}", sub);
    var note = $(".svc-top .note");
    if (note) { var mp = document.createElement("p"), ma = document.createElement("a"); mp.className = "note";
      ma.href = sv[0]; ma.textContent = "More about " + sv[1].toLowerCase() + " →"; mp.appendChild(ma); note.parentNode.insertBefore(mp, note.nextSibling); }
    var sel = $("#quote select");
    if (sel) for (var oi = 0; oi < sel.options.length; oi++) if (sel.options[oi].text === sv[1]) sel.selectedIndex = oi;
  }

  // Email address from settings.js
  var MAIL = (S.email || "").trim() || "info@elitepestcontrolmelbourne.com.au";
  all("[data-mailto]").forEach(function (a) { a.href = "mailto:" + MAIL; $("span", a).textContent = MAIL; });

  // Round badges: any badge set to false in settings.js is hidden
  var B = S.badges || {};
  all("[data-badge]").forEach(function (li) { li.hidden = B[li.dataset.badge] === false; });

  // Menu
  var menu = $("#menu"), btn = $("#menu-btn");
  function setMenu(o) { menu.hidden = !o; btn.setAttribute("aria-expanded", o); btn.textContent = o ? "Close" : "Menu"; document.body.classList.toggle("locked", o); }
  btn.addEventListener("click", function () { setMenu(menu.hidden); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { setMenu(false); btn.focus(); } });

  // Bug guide filter
  var tags = all(".filter button");
  tags.forEach(function (b) { b.addEventListener("click", function () {
    tags.forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    all(".bugs li").forEach(function (li) { li.hidden = !!b.dataset.tag && li.dataset.tags.split(" ").indexOf(b.dataset.tag) < 0; });
  }); });

  // Job videos: silent, start when scrolled into view, unless the visitor prefers less motion
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) {
      if (!x.isIntersecting) return;
      io.unobserve(x.target); x.target.muted = true;
      var p = x.target.play(); if (p) p.catch(function () {});
    }); }, { threshold: 0.4 });
    all(".shots video").forEach(function (v) { io.observe(v); });
  }

  // Count call, text and email taps
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a"), h = a && a.getAttribute("href"); if (!h) return;
    if (h.indexOf("tel:+") === 0) track("call_click");
    if (h.indexOf("sms:") === 0) track("text_click");
    if (h.indexOf("mailto:") === 0) track("email_click");
  });
})();
(function () {
  var y = String(new Date().getFullYear());
  var els = document.querySelectorAll(".yr");
  for (var i = 0; i < els.length; i++) els[i].textContent = y;
})();
