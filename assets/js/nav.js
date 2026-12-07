/* ヘッダーのメニュー（スマホ）と、コラムへの出入りのクリック計測 */
(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  if (header && toggle) {
    function setOpen(open) {
      header.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
    }
    toggle.addEventListener("click", function () { setOpen(!header.classList.contains("menu-open")); });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") setOpen(false); });
    header.querySelectorAll(".sp-menu a").forEach(function (a) { a.addEventListener("click", function () { setOpen(false); }); });
    window.addEventListener("resize", function () { if (window.innerWidth > 960) setOpen(false); });
  }
  /* data-nav を持つリンクのクリックを GA4 に送る（イベント名 column_nav_click） */
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest ? ev.target.closest("a[data-nav]") : null;
    if (!a || typeof gtag !== "function") return;
    gtag("event", "column_nav_click", {
      link_target: a.getAttribute("data-nav"),
      link_location: a.getAttribute("data-nav-loc") || "",
      page_path: location.pathname,
      transport_type: "beacon"
    });
  });
})();
