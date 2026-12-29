var CONTACT_EMAIL = "saehjmsh12@gmail.com";

document.addEventListener("DOMContentLoaded", function () {
  // Mobile menu
  var btn = document.querySelector(".menu-btn");
  var nav = document.querySelector("nav.main");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Email links use the address above
  document.querySelectorAll("[data-email]").forEach(function (a) {
    a.href = "mailto:" + CONTACT_EMAIL;
    a.textContent = CONTACT_EMAIL;
  });
  document.querySelectorAll("[data-email-text]").forEach(function (b) { b.textContent = CONTACT_EMAIL; });
  var lastMessage = "";

  // Portfolio filters
  var filters = document.querySelectorAll(".filters button");
  filters.forEach(function (b) {
    b.addEventListener("click", function () {
      var cat = b.getAttribute("data-filter");
      filters.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      document.querySelectorAll("[data-cat]").forEach(function (item) {
        var show = cat === "all" || item.getAttribute("data-cat").split(" ").indexOf(cat) !== -1;
        item.hidden = !show;
      });
    });
  });

  // Contact form: checks the fields, then opens the visitor's email app with the details filled in
  var form = document.querySelector("#project-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll("[required]").forEach(function (f) {
        var bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value.trim()));
        f.classList.toggle("invalid", bad);
        if (bad) ok = false;
      });
      if (!ok) { form.querySelector(".invalid").focus(); return; }
      var v = function (n) { return form.elements[n].value.trim(); };
      var body = "Name: " + v("name") + "\nEmail: " + v("email") + "\nBusiness: " + (v("business") || "-") +
        "\nService: " + v("service") + "\nDeadline: " + (v("deadline") || "-") + "\n\n" + v("message");
      lastMessage = body;
      try { window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" +
        encodeURIComponent("New project: " + v("service")) + "&body=" + encodeURIComponent(body); } catch (err) {}
      document.querySelector("#form-notice").style.display = "block";
    });
    var copyBtn = document.querySelector("#copy-msg");
    copyBtn.addEventListener("click", function () {
      var ok = document.querySelector("#copy-ok");
      navigator.clipboard.writeText(lastMessage).then(function () { ok.textContent = "Copied."; },
        function () { ok.textContent = "Copy did not work here. Please select and copy your message from the form."; });
    });
    form.querySelectorAll("input,select,textarea").forEach(function (f) {
      f.addEventListener("input", function () { f.classList.remove("invalid"); });
    });
  }
});
