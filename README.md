# README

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
## site map

```bash
[tk-mba]$ tree -a -I 'node_modules|.git|.DS_Store'
.
├── .gitignore
├── .vivliostyle
│   ├── .vite
│   │   └── deps
│   │       ├── _metadata.json
│   │       └── package.json
│   ├── book
│   │   ├── assets
│   │   │   └── fonts
│   │   │       ├── noto-sans-jp
│   │   │       │   ├── NotoSansJP-VariableFont_wght.ttf
│   │   │       │   └── static
│   │   │       │       ├── NotoSansJP-Black.ttf
│   │   │       │       ├── NotoSansJP-Bold.ttf
│   │   │       │       ├── NotoSansJP-ExtraBold.ttf
│   │   │       │       ├── NotoSansJP-ExtraLight.ttf
│   │   │       │       ├── NotoSansJP-Light.ttf
│   │   │       │       ├── NotoSansJP-Medium.ttf
│   │   │       │       ├── NotoSansJP-Regular.ttf
│   │   │       │       ├── NotoSansJP-SemiBold.ttf
│   │   │       │       └── NotoSansJP-Thin.ttf
│   │   │       └── noto-serif-jp
│   │   │           ├── NotoSerifJP-VariableFont_wght.ttf
│   │   │           └── static
│   │   │               ├── NotoSerifJP-Black.ttf
│   │   │               ├── NotoSerifJP-Bold.ttf
│   │   │               ├── NotoSerifJP-ExtraBold.ttf
│   │   │               ├── NotoSerifJP-ExtraLight.ttf
│   │   │               ├── NotoSerifJP-Light.ttf
│   │   │               ├── NotoSerifJP-Medium.ttf
│   │   │               ├── NotoSerifJP-Regular.ttf
│   │   │               └── NotoSerifJP-SemiBold.ttf
│   │   ├── manuscript
│   │   │   ├── chapters
│   │   │   │   └── test-body.html
│   │   │   └── manuscript.html
│   │   └── styles
│   │       └── css
│   │           └── style.css
│   └── publication.json
├── book
│   ├── assets
│   │   └── fonts
│   │       ├── noto-sans-jp
│   │       │   ├── NotoSansJP-VariableFont_wght.ttf
│   │       │   ├── OFL.txt
│   │       │   ├── README.txt
│   │       │   └── static
│   │       │       ├── NotoSansJP-Black.ttf
│   │       │       ├── NotoSansJP-Bold.ttf
│   │       │       ├── NotoSansJP-ExtraBold.ttf
│   │       │       ├── NotoSansJP-ExtraLight.ttf
│   │       │       ├── NotoSansJP-Light.ttf
│   │       │       ├── NotoSansJP-Medium.ttf
│   │       │       ├── NotoSansJP-Regular.ttf
│   │       │       ├── NotoSansJP-SemiBold.ttf
│   │       │       └── NotoSansJP-Thin.ttf
│   │       └── noto-serif-jp
│   │           ├── NotoSerifJP-VariableFont_wght.ttf
│   │           ├── OFL.txt
│   │           ├── README.txt
│   │           └── static
│   │               ├── NotoSerifJP-Black.ttf
│   │               ├── NotoSerifJP-Bold.ttf
│   │               ├── NotoSerifJP-ExtraBold.ttf
│   │               ├── NotoSerifJP-ExtraLight.ttf
│   │               ├── NotoSerifJP-Light.ttf
│   │               ├── NotoSerifJP-Medium.ttf
│   │               ├── NotoSerifJP-Regular.ttf
│   │               └── NotoSerifJP-SemiBold.ttf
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
│           ├── samples
│           │   ├── dialogue-scene.scss
│           │   └── notes-test.scss
│           ├── shared
│           │   ├── _index.scss
│           │   ├── _mixins.scss
│           │   └── _variables.scss
│           ├── style.scss
│           └── themes
│               ├── _index.scss
│               └── _traditional.scss
├── client-report.code-workspace
├── docs
│   ├── _days
│   │   ├── 02-サービス範囲・責任分担.md
│   │   ├── 03-モノクロ本文PDF制作仕様書.md
│   │   ├── 04-割注仕様書.md
│   │   ├── 05-商品仕様書.md
│   │   ├── 06-制作環境構築.md
│   │   ├── 06-制作環境構築.pdf
│   │   └── 07-本文構造.md
│   ├── _today_todo.md
│   ├── _現在把握している文字組の課題.md
│   ├── client-questionnaire.md
│   ├── client-questionnaire.pdf
│   ├── hearing-sheet.md
│   ├── hearing-sheet.pdf
│   ├── japanese-vertical-book-v1.md
│   ├── japanese-vertical-book-v1.pdf
│   ├── KDP物理仕様・A5基本版面設計.md
│   ├── product-definition.md
│   ├── product-definition.pdf
│   ├── publication-scope.md
│   ├── publication-scope.pdf
│   ├── README.md
│   ├── service-scope.md
│   ├── service-scope.pdf
│   ├── service-terms.md
│   ├── service-terms.pdf
│   ├── standard-folder-structure.md
│   ├── standard-folder-structure.pdf
│   ├── todo.md
│   ├── todo.pdf
│   ├── 開発_英数字の入力・原稿クリーンアップ・縦中横.md
│   ├── 開発_英数字の入力・原稿クリーンアップ・縦中横.pdf
│   ├── 環境整理のためのメモ.md
│   ├── 環境整理のためのメモ.pdf
│   ├── 構文_ルビ.md
│   ├── 構文_ルビ.pdf
│   ├── 構文_引用.md
│   ├── 構文_引用.pdf
│   ├── 構文_英数字の入力・原稿クリーンアップ・縦中横.md
│   ├── 構文_英数字の入力・原稿クリーンアップ・縦中横.pdf
│   ├── 構文_技術環境.md
│   ├── 構文_技術環境.pdf
│   ├── 構文_旧字体・異体字.md
│   ├── 構文_旧字体・異体字.pdf
│   ├── 構文_強調・傍点.md
│   ├── 構文_強調・傍点.pdf
│   ├── 構文_見出し.md
│   ├── 構文_見出し.pdf
│   ├── 構文_図写真索引.md
│   ├── 構文_図写真索引.pdf
│   ├── 構文_注.md
│   ├── 構文_注.pdf
│   ├── 構文_扉とページの開始.md
│   ├── 構文_扉とページの開始.pdf
│   ├── 構文_標準書体.md
│   ├── 構文_標準書体.pdf
│   ├── 構文_本文段落.md
│   ├── 構文_本文段落.pdf
│   └── 目次.md
├── package-lock.json
├── package.json
├── README.md
├── tmp
├── vivliostyle.config.js
├── vivliostyle.dialogue-scene.config.js
├── vivliostyle.notes-endnote.config.js
└── vivliostyle.notes-footnote.config.js
```

## Node.jsのバージョン管理方針

Node.jsは、正式なLTS版を使用し、Voltaでプロジェクトごとにバージョンを固定します。現在の採用バージョンは、各プロジェクトの`package.json`を正とします。

新しいメジャーバージョンが公開されても、制作途中では理由なく更新しません。

毎年一回、使用中のNode.jsのサポート期間を確認します。サポート終了まで一年を切った場合は、移行先のLTS版を選び、ビルドと主要機能を確認した上で更新します。

複数の関連プロジェクトは、可能な範囲で同じLTS版へ揃えます。