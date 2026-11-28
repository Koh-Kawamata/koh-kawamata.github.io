# Minimal Nomad — 公式サイト

Koh Kawamata / Norith のブランド『Minimal Nomad』の公式サイト。
YouTube・note・Threads をつなぐ中心基地（玄関口／ポートフォリオ）で、
note メンバーシップ『Ekoh -地球の遊牧民たち-』への入口です。

- 完全0円（クレジットカード登録不要）
- 静的サイト（HTML / CSS / Vanilla JS のみ、外部CDN・外部フォント不使用）
- GitHub Pages / Cloudflare Pages でそのまま公開できる構成
- 決済機能なし・個人情報を保存するDBなし（決済・会員管理は note 側）

## 公開中のURL（公開後に記入）

- サイト: （GitHub Pages 有効化後に記入）
- note: https://note.com/norith_tabi
- YouTube: https://www.youtube.com/channel/UCNEvAq-xsL5xSJ4F8cp9YlQ
- Threads: https://www.threads.net/@koh_kawamata

## ディレクトリ構成

```text
minimal-nomad-site/
├── index.html            # トップページ（Hero / Journey / Media / Ekoh / App Entrance）
├── 404.html              # GitHub Pages 用の404ページ
├── .nojekyll             # GitHub Pages で Jekyll 処理を無効化
├── assets/
│   ├── css/style.css     # サイト全体のスタイル（1ファイル）
│   └── js/
│       ├── main.js       # トップページ用（フッターの年表示のみ）
│       └── gate.js       # /app/ の合言葉ゲートとアプリ一覧の描画
├── app/
│   ├── index.html        # メンバー限定アプリ置き場（合言葉ゲート付き）
│   ├── apps.json         # アプリ一覧の登録ファイル
│   └── README.md         # 既存アプリの統合手順
└── README.md             # このファイル
```

## 合言葉の変更方法（/app/）

1. `assets/js/gate.js` を開く。
2. ファイル上部の `const PASSCODE = "CHANGE_ME";` の値を合言葉に置き換える。
   例: `const PASSCODE = "ekoh-2027";`
3. 変更はこの1か所だけ。ほかのファイルの編集は不要。
4. GitHub に push すれば公開サイトに反映される。
5. 合言葉は note の限定掲示板などでメンバーにだけ共有する。

### 正直な注意点

合言葉ゲートはクライアント側の簡易ゲートです。ページのソースを
見れば合言葉もアプリの中身も確認できてしまうため、本当の意味での
アクセス制御にはなりません。過剰な秘匿が必要な情報やアプリはここに
置かない運用にしてください。

## 既存アプリの統合手順（概要）

詳細は `app/README.md` を参照。流れだけまとめると:

1. 既存アプリ（家計簿・持ち物管理・ランニング・食事・栄養・道塗りマップ等）を
   静的ファイル化し、`app/<アプリ名>/index.html` の形で配置する。
2. 外部API・外部サーバーへの依存をなくし、データはブラウザ内
   （localStorage など）にだけ保存する形にする。
3. `app/apps.json` に1行追加する（`status` を `"ready"` にし、`url` に
   アプリのパスを書く）。
4. 動作確認して push する。

## 公開までのステップ（GitHub Pages）

前提: GitHub アカウント作成済み。

1. GitHub で新規リポジトリを作成する（例: `minimal-nomad-site`、Public）。
2. このフォルダでリモートを追加して push する。

   ```bash
   cd minimal-nomad-site
   git remote add origin https://github.com/<ユーザー名>/minimal-nomad-site.git
   git branch -M main
   git push -u origin main
   ```

3. GitHub のリポジトリ画面で Settings → Pages を開く。
4. 「Build and deployment」の Source で「Deploy from a branch」を選ぶ。
5. Branch を `main`、フォルダを `/ (root)` にして Save。
6. 数分後、表示される `https://<ユーザー名>.github.io/minimal-nomad-site/` が公開URLになる。

### Cloudflare Pages で公開する場合

1. Cloudflare Pages で「Create application」→「Pages」→「Connect to Git」。
2. 同じリポジトリを選び、Build command と Output directory は空欄のまま
   （静的ファイルのみのためビルド不要）→ Deploy。

## 更新のしかた（日常の運用）

1. ファイルを編集する（文章の修正は `index.html`、合言葉は `gate.js`、
   アプリの追加は `app/apps.json` と `app/<アプリ名>/`）。
2. ローカルで確認する（ブラウザで `index.html` を開くだけでよい）。
3. コミットして push する。

   ```bash
   git add -A
   git commit -m "更新内容を一言で"
   git push
   ```

4. 数分で公開サイトに反映される。

## セキュリティ方針

- 本名・メールアドレス・連絡先・決済情報はコード内・ブラウザストレージ・
  リポジトリのどこにも書かない。公開名は Koh Kawamata / Norith のみ。
- 外部の不審なCDNやスクリプトを読み込まない。フォントはシステムフォントのみ。
- ユーザー入力（合言葉）は HTML として描画しない（XSS対策）。
- APIキー等のシークレットをフロントエンドに書かない。
- `app/index.html` には `noindex, nofollow` を指定し、検索エンジンに
  載らないようにしている。
