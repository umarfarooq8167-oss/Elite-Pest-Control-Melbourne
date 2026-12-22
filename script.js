(function () {
  var PHONE = "610410998932", S = window.SITE || {};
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
  if (subs.length && sl) { subs.forEach(function (x) { var li = document.createElement("li"); li.textContent = x; sl.appendChild(li); }); sl.hidden = false; }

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

  // Count call, text and email taps
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a"), h = a && a.getAttribute("href"); if (!h) return;
    if (h.indexOf("tel:+") === 0) track("call_click");
    if (h.indexOf("sms:") === 0) track("text_click");
    if (h.indexOf("mailto:") === 0) track("email_click");
  });

  // Quote form opens email or Messages with the details filled in
  all(".quote-form").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = function (k) { return f.elements[k].value.trim(); }, by = (e.submitter && e.submitter.value) || "email";
      var m = "Quote request\nName: " + v("name") + "\nPhone: " + v("phone") + "\nSuburb: " + v("suburb") + "\nService: " + v("service") + (v("details") ? "\nDetails: " + v("details") : "");
      track("quote_request", { method: by, service: v("service") });
      if (by === "email") { location.href = "mailto:" + MAIL + "?subject=" + encodeURIComponent("Quote request: " + v("service") + ", " + v("suburb")) + "&body=" + encodeURIComponent(m.replace(/\n/g, "\r\n")); return; }
      location.href = "sms:+" + PHONE + "?&body=" + encodeURIComponent(m);
    });
  });
})();
