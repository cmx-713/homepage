/* 工具详情页：按 ?id= 渲染对应工具 */
(function () {
  const id = new URLSearchParams(location.search).get("id");
  const tool = TOOLS.find(function (t) { return t.id === id; });
  const root = document.getElementById("detail");
  if (!root) return;

  if (!tool) {
    root.innerHTML =
      '<div class="placeholder"><div class="pic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg></div>' +
      "<h2>未找到该工具</h2>" +
      '<p>链接可能已失效。回到工具广场看看全部工具吧。</p>' +
      '<a class="btn btn-primary" href="index.html">返回工具广场</a></div>';
    return;
  }

  const icon = ICON[tool.category] || "";
  const steps = tool.steps.map(function (s) { return "<li>" + s + "</li>"; }).join("");
  root.innerHTML =
    '<section class="detail-hero"><div class="container">' +
    '<div class="breadcrumb"><a href="index.html">工具广场</a> / ' + tool.category + "</div>" +
    '<div class="ic">' + icon + "</div>" +
    "<h1>" + tool.name + "</h1>" +
    "<p>" + tool.desc + "</p>" +
    "</div></section>" +
    '<div class="container"><div class="detail-grid"><div>' +
    '<div class="panel reveal"><h3><span class="dot"></span>使用说明</h3><ol class="steps">' + steps + "</ol></div>" +
    '<div class="panel reveal"><h3><span class="dot"></span>适用场景</h3><p>' + tool.scene + "</p></div>" +
    '<div class="panel story-block reveal"><h3><span class="dot"></span>项目故事 · 为什么做这个工具</h3>' +
    "<p><strong>开发背景</strong><br>" + tool.story.background + "</p>" +
    "<blockquote>" + tool.story.data + "</blockquote>" +
    '<p style="margin-top:12px"><strong>一点反思</strong><br>' + tool.story.reflection + "</p></div>" +
    "</div>" +
    '<aside class="aside"><div class="panel"><h3><span class="dot"></span>工具信息</h3>' +
    '<div class="kv"><span>分类</span><span>' + tool.category + "</span></div>" +
    '<div class="kv"><span>形态</span><span>网页工具 · 免安装</span></div>' +
    '<div class="kv"><span>适合人群</span><span>英语学习者</span></div>' +
    '<a class="btn btn-primary btn-block" style="margin-top:16px" href="#">开始使用 →</a>' +
    '<p class="form-note" style="margin-top:10px">* 入口为占位，后续接入真实工具地址。</p>' +
    "</div></aside></div></div>";

  document.title = tool.name + " · 智学英语 Hub";
})();
