// Minimal Nomad — メンバー限定アプリ置き場の合言葉ゲート
//
//
// 下の PASSCODE の値 "CHANGE_ME" を、合言葉に置き換えるだけです。
// 例: const PASSCODE = "ekoh-2027";
// 変更後は GitHub に push し直せば公開サイトに反映されます。
// 合言葉は note の限定掲示板などでメンバーにだけ共有してください。
//
//
// これはクライアント側の簡易ゲートです。ページのソースコードを
// 見れば合言葉もアプリの中身も確認できてしまうため、本当の意味での
// アクセス制御にはなりません。過剰な秘匿が必要な情報やアプリは
// ここには置かない運用にしてください。
// 入力値は HTML として描画しないため、XSS の心配はありません。
// 合言葉はブラウザを閉じるまでの間だけ sessionStorage に保持し、
// ローカルストレージには残しません。

(function () {
"use strict";

// ★★★ 合言葉はここだけを変更する ★★★
var PASSCODE = "CHANGE_ME";

var SESSION_KEY = "minimal-nomad-unlocked";
var gateEl = document.getElementById("gate");
var appEl = document.getElementById("app-area");
var formEl = document.getElementById("gate-form");
var inputEl = document.getElementById("passcode");
var errorEl = document.getElementById("gate-error");

function unlock() {
gateEl.hidden = true;
appEl.hidden = false;
renderApps();
}

function showError(message) {
// textContent のみで表示し、入力値を HTML として描画しない
errorEl.textContent = message;
}

// すでに合言葉が設定されていない（プレースホルダのまま）場合の案内
if (PASSCODE === "CHANGE_ME") {
showError("合言葉はまだ設定されていません。サイト管理者にご連絡ください。");
inputEl.disabled = true;
formEl.querySelector("button").disabled = true;
return;
}

try {
if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
unlock();
return;
}
} catch (e) {
// sessionStorage が使えない環境では、毎回入力してもらう
}

formEl.addEventListener("submit", function (event) {
event.preventDefault();
var value = inputEl.value;

if (value === PASSCODE) {
try {
window.sessionStorage.setItem(SESSION_KEY, "1");
} catch (e) {
// 保存できなくても、この画面遷移内では表示する
}
showError("");
unlock();
} else {
showError("合言葉が違います。もう一度お試しください。");
inputEl.value = "";
inputEl.focus();
}
});

// アプリ一覧を apps.json から描画する
function renderApps() {
var listEl = document.getElementById("app-list");
if (!listEl) return;
fetch("apps.json")
.then(function (res) { return res.json();})
.then(function (apps) {
listEl.innerHTML = "";
apps.forEach(function (app) {
var li = document.createElement("li");
li.className = "app-card";

var title = document.createElement("h3");
title.textContent = app.name;

var desc = document.createElement("p");
desc.textContent = app.description;

var status = document.createElement("span");
status.className = "status" + (app.status === "ready"? " ready": "");
status.textContent = app.status === "ready"? "利用できます": "準備中";

li.appendChild(title);
li.appendChild(desc);
if (app.status === "ready" && app.url) {
var link = document.createElement("a");
link.className = "btn btn-ghost";
link.href = app.url;
link.textContent = "開く";
li.appendChild(link);
} else {
li.appendChild(status);
}
listEl.appendChild(li);
});
})
.catch(function () {
listEl.innerHTML = "";
var li = document.createElement("li");
li.className = "app-card";
var p = document.createElement("p");
p.textContent = "アプリ一覧を読み込めませんでした。";
li.appendChild(p);
listEl.appendChild(li);
});
}
})();
