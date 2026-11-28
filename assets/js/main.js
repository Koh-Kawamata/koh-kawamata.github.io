// Minimal Nomad — トップページ用スクリプト
// 外部通信なし。フッターの年表示と、Ekohプラン選択のみ行う。
(function () {
  "use strict";
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var cards = Array.prototype.slice.call(document.querySelectorAll(".plan-card"));
  var nameEl = document.getElementById("selected-plan-name");
  var priceEl = document.getElementById("selected-plan-price");
  if (!cards.length || !nameEl || !priceEl) return;

  function select(card) {
    cards.forEach(function (c) {
      var on = c === card;
      c.classList.toggle("is-selected", on);
      c.setAttribute("aria-checked", on ? "true" : "false");
    });
    nameEl.textContent = card.getAttribute("data-plan-name") || "";
    priceEl.textContent = card.getAttribute("data-plan-price") || "";
  }

  cards.forEach(function (card) {
    card.addEventListener("click", function (e) {
      if (e.target.closest("a")) return; // 参加ボタンのクリックはそのまま遷移
      select(card);
    });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        select(card);
      }
    });
  });
})();
