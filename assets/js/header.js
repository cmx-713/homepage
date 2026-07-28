/* 统一注入顶部磨砂导航 + 移动端覆盖菜单 + 滚动揭示动画 */
(function () {
  const NAV = [
    { href: "index.html", label: "工具广场" },
    { href: "about.html", label: "关于我" },
    { href: "awards.html", label: "获奖展示" },
    { href: "contact.html", label: "联系留言" },
    { href: "stats.html", label: "数据统计" }
  ];
  const path = location.pathname.split("/").pop() || "index.html";
  const links = NAV.map(function (n) {
    const active = n.href === path ? ' class="active"' : "";
    return '<li><a href="' + n.href + '"' + active + ">" + n.label + "</a></li>";
  }).join("");

  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="container nav">' +
      '<a class="brand" href="index.html"><span class="logo">智</span><span>智学英语 <b>Hub</b></span></a>' +
      '<button class="nav-toggle" aria-label="菜单"><span></span><span></span><span></span></button>' +
      '<ul class="nav-links">' + links +
      '<li class="nav-cta"><a class="btn btn-sm" href="contact.html">联系老师</a></li></ul>' +
      "</div>";
  }

  /* 移动端覆盖菜单 */
  let mm = document.querySelector(".mobile-menu");
  if (!mm && header) {
    mm = document.createElement("nav");
    mm.className = "mobile-menu";
    const mlinks = NAV.map(function (n) {
      const active = n.href === path ? ' class="active"' : "";
      return '<a href="' + n.href + '"' + active + ">" + n.label + "</a>";
    }).join("");
    mm.innerHTML = mlinks +
      '<a class="btn btn-primary btn-block mm-cta" href="contact.html">联系老师</a>';
    document.body.appendChild(mm);
  }
  if (header) {
    header.querySelector(".nav-toggle").addEventListener("click", function () {
      document.body.classList.toggle("menu-open");
    });
    mm.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { document.body.classList.remove("menu-open"); });
    });
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="container footer-grid">' +
      '<div><div class="brand" style="color:var(--ink)"><span class="logo">智</span><span>智学英语 <b>Hub</b></span></div>' +
      '<div class="small" style="margin-top:8px">陈老师的 AI 辅助外语学习工具集合 · 个人作品集</div></div>' +
      '<div class="small"></div>' +
      "</div>";
  }

  /* 滚动揭示（含动态注入的内容） */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    const scan = function () {
      document.querySelectorAll(".reveal:not(.in)").forEach(function (el) { io.observe(el); });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }
})();
