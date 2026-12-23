# README

## 予定

* 第1段階	Markdownによるレポート制作
* 第2段階	顧客別のデザインテンプレート

5. 第2段階の作業内容
- [ ] 組版変数とデザイン変数の分離
- [ ] 顧客別テーマの切り替え機能
- [ ] ロゴの配置機能
- [ ] 柱・フッターの可変化
- [ ] 顧客別の原稿管理
- [ ] 3種類程度のテンプレートを作成
- [ ] PDF出力による検証

それぞれの役割を明確にしておきます。
ディレクトリ	役割
common/	基本的な組版ルール
shared/	組版変数・共通mixin
themes/	レポートの構造とデザイン
brands/	顧客固有のデザイン設定

* 第3段階	CSVから実績表・グラフを自動生成
* 第4段階	広告データ・GA4との連携
* 第5段階	定期レポートの半自動生成




## bash

大丈夫です。普段のプレビューは、ターミナルを2つ使います。

1つ目でSCSSを監視します。

```sh
npm run sass:watch
```

2つ目でVivliostyleを起動します。

```sh
npm run preview
```

一度だけCSSを生成する場合は、

```sh
npm run sass:build
```

PDFを出力する場合は、先にSCSSを生成してから、

```sh
npm run sass:build
npm run build
```

です。

`README.md`には、次をそのまま記録しておけば大丈夫です。

```md
## 組版のプレビューとPDF出力

プロジェクトのルートディレクトリで実行する。

### プレビューしながらSCSSを編集する

ターミナルを二つ開く。

ターミナル1では、SCSSの変更を監視してCSSを自動生成する。

```sh
npm run sass:watch
```

ターミナル2では、Vivliostyleのプレビューを起動する。

```sh
npm run preview
```

SCSSを保存するとCSSが更新され、Vivliostyleのプレビューへ反映される。

### CSSを一度だけ生成する

```sh
npm run sass:build
```

### PDFを出力する

SCSSからCSSを生成した後、VivliostyleでPDFを出力する。

```sh
npm run sass:build
npm run build
```

生成されるPDF：

```text
book/output/test-output.pdf
```

### プレビュー対象の原稿

プレビューおよびPDF出力の対象は、`vivliostyle.config.js` の `entry` で指定する。

```js
entry: ["book/manuscript/sample.md"],
```
```

覚えるものは、基本的にこの二つです。

```sh
npm run sass:watch
npm run preview
```



### ① Sass監視（サンプルA）

```zsh
npx sass --watch --poll \
  --load-path=report/styles/scss \
  report/styles/scss/client-A.scss:report/styles/css/client-A.css \
  --no-source-map
```

### ② プレビュー（別ターミナル）

```zsh
CLIENT=client-A PERIOD=2026-12 npm run preview
```

### ③ PDF出力

```zsh
npm run sass:client-A
CLIENT=client-A PERIOD=2026-12 npm run build
```

監視中なら `npm run sass:client-A` は省略できます。

出力先は `report/output/client-A_2026-12.pdf` です。

- 入力 report/clients/client-B/2026-12.md
- 配色 report/styles/css/client-B.css
- 出力 report/output/client-B_2026-12.pdf

**注意：名称を勝手に変えられない。**


## site map

```bash
[tk-mba]$ tree -a -I 'node_modules|.git|.DS_Store'
.
├── .gitignore
├── .vivliostyle
│   ├── publication.json
│   └── report
│       ├── assets
│       │   └── fonts
│       │       ├── noto-sans-jp
│       │       │   └── NotoSansJP-VariableFont_wght.ttf
│       │       └── noto-serif-jp
│       │           └── NotoSerifJP-VariableFont_wght.ttf
│       ├── manuscript
│       │   └── manuscript.html
│       └── styles
│           └── css
│               └── style.css
├── client-report.code-workspace
├── docs
├── package-lock.json
├── package.json
├── README.md
├── report
│   ├── assets
│   │   └── fonts
│   │       ├── noto-sans-jp
│   │       │   ├── NotoSansJP-VariableFont_wght.ttf
│   │       │   ├── OFL.txt
│   │       │   └── README.txt
│   │       └── noto-serif-jp
│   │           ├── NotoSerifJP-VariableFont_wght.ttf
│   │           ├── OFL.txt
│   │           └── README.txt
│   ├── manuscript
│   │   ├── manuscript.md
│   │   └── tmp
│   │       ├── backmatter
│   │       ├── chapters
│   │       │   ├── test-body_禁則.md
│   │       │   └── test-body.md
│   │       ├── frontmatter
│   │       └── sample.md
│   ├── output
│   │   └── report.pdf
│   ├── scripts
│   └── styles
│       ├── css
│       │   └── style.css
│       └── scss
│           ├── common
│           │   ├── _base.scss
│           │   ├── _fonts.scss
│           │   ├── _index.scss
│           │   ├── _page.scss
│           │   └── _typography.scss
│           ├── shared
│           │   ├── _index.scss
│           │   ├── _mixins.scss
│           │   └── _variables.scss
│           ├── style.scss
│           └── themes
│               ├── _index.scss
│               └── _report.scss
├── tmp
└── vivliostyle.config.js
```

## Node.jsのバージョン管理方針

Node.jsは、正式なLTS版を使用し、Voltaでプロジェクトごとにバージョンを固定します。現在の採用バージョンは、各プロジェクトの`package.json`を正とします。

新しいメジャーバージョンが公開されても、制作途中では理由なく更新しません。

毎年一回、使用中のNode.jsのサポート期間を確認します。サポート終了まで一年を切った場合は、移行先のLTS版を選び、ビルドと主要機能を確認した上で更新します。

複数の関連プロジェクトは、可能な範囲で同じLTS版へ揃えます。