/* 首页 / 工具广场：渲染卡片墙 + 搜索 + 分类筛选 */
(function () {
  const grid = document.getElementById("tool-grid");
  const filters = document.getElementById("filters");
  const search = document.getElementById("search");
  if (!grid) return;

  const present = Array.from(new Set(TOOLS.map(function (t) { return t.category; })));
  const cats = ["全部"].concat(present);

  const searchIcon =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>';
  const goArrow = ICONS.arrow;

  filters.innerHTML = cats.map(function (c, i) {
    const count = c === "全部" ? TOOLS.length : TOOLS.filter(function (t) { return t.category === c; }).length;
    return '<button class="chip' + (i === 0 ? " active" : "") + '" data-cat="' + c + '">' + c +
      '<span class="count">' + count + "</span></button>";
  }).join("");

  function render(list) {
    if (!list.length) {
      grid.innerHTML = '<p class="muted">没有匹配的工具，换个关键词试试。</p>';
      return;
    }
    grid.innerHTML = list.map(function (t, i) {
      const icon = ICON[t.category] || "";
      return '<article class="tool-card reveal" style="--d:' + (i * 0.05).toFixed(2) + 's" data-id="' + t.id + '">' +
        '<div class="ic">' + icon + "</div>" +
        "<h3>" + t.name + "</h3>" +
        '<p class="desc">' + t.desc + "</p>" +
        '<div class="tags"><span class="tag">' + t.category + "</span></div>" +
        '<span class="go">查看详情 ' + goArrow + "</span>" +
        "</article>";
    }).join("");
    grid.querySelectorAll(".tool-card").forEach(function (el) {
      el.addEventListener("click", function () {
        location.href = "tool.html?id=" + el.dataset.id;
      });
    });
  }

  let curCat = "全部";
  function apply() {
    const q = (search.value || "").trim().toLowerCase();
    let list = TOOLS.filter(function (t) { return curCat === "全部" || t.category === curCat; });
    if (q) {
      list = list.filter(function (t) {
        return (t.name + t.desc + t.category).toLowerCase().indexOf(q) > -1;
      });
    }
    render(list);
  }

  filters.addEventListener("click", function (e) {
    const b = e.target.closest(".chip");
    if (!b) return;
    filters.querySelectorAll(".chip").forEach(function (x) { x.classList.remove("active"); });
    b.classList.add("active");
    curCat = b.dataset.cat;
    apply();
  });
  search.addEventListener("input", apply);

  render(TOOLS);
})();
