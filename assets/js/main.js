// Minimal Nomad — トップページ用スクリプト
// 外部通信なし。フッターの年表示のみ行う。
(function () {
  "use strict";
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
