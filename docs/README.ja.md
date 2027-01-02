<p align="center">
  <a href="../README.md">English</a> · <a href="../README.zh-TW.md">繁體中文</a> · <a href="README.zh_CN.md">简体中文</a> · <strong>日本語</strong> · <a href="README.ko.md">한국어</a> · <a href="README.fr.md">Français</a> · <a href="README.es.md">Español</a>
</p>

<p align="center">
  <img src="../icons/icon128.png" width="72" alt="Shopping Link Copier のロゴ">
</p>

<h1 align="center">Shopping Link Copier</h1>

<p align="center">
  台湾の通販サイト10店で商品名と整理したURLをまとめてコピー。チャットや買い物メモ、価格比較にそのまま使えます。
</p>

<p align="center">
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/latest"><img src="https://img.shields.io/github/v/release/7mentori/Shopping-Link-Copier?label=stable&amp;color=16765A" alt="最新の安定版"></a>
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases"><img src="https://img.shields.io/github/v/release/7mentori/Shopping-Link-Copier?include_prereleases&amp;label=preview&amp;color=315BC4" alt="プレリリースを含む最新版"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/github/license/7mentori/Shopping-Link-Copier?color=555D6D" alt="ライセンス MIT"></a>
</p>

<p align="center">
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.1/Shopping-Link-Copier-v1.0.1.zip"><strong>プレリリース版 v1.0.1 · 拡張機能 ZIP</strong></a> &nbsp;·&nbsp; <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.0/Shopping-Link-Copier-v1.0.0-source.zip"><strong>安定版 v1.0.0 · ソース ZIP</strong></a><br>
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.1">リリースノート · v1.0.1</a> &nbsp;·&nbsp; <a href="https://github.com/7mentori/Shopping-Link-Copier/releases">すべてのバージョン</a>
</p>

![特力屋の商品ページに表示されたコピーボタンと日本語の完了通知](screenshots/chrome-copy-ja.png)

*Chrome で開いた特力屋の商品ページ。商品名の横に移動したボタンを押すと、右下にコピー完了の通知が表示されます。 画像はプレリリース版です。*

[導入](#導入) · [コピー](#コピー) · [設定](#設定) · [対応サイト](#対応サイト) · [よくある質問](#よくある質問) · [開発](#開発) · [変更履歴](#変更履歴)

## 導入

Windows、macOS、Linux のデスクトップ版 Chrome 102 以降に対応します。CPU にかかわらず共通の ZIP を使用でき、ビルドやアカウント登録は不要です。

1. どちらかの ZIP を保存先のフォルダに展開します。安定版では `Shopping-Link-Copier` サブフォルダを開きます。プレリリース版では展開先の直下に `manifest.json` があります。
2. Chrome で `chrome://extensions` を開き、**デベロッパー モード**をオンにします。
3. **パッケージ化されていない拡張機能を読み込む**をクリックし、直下に `manifest.json` があるフォルダを選択します。開いている商品ページを再読み込みします。

> 更新時は同じフォルダ内のファイルを差し替え、Chrome で「再読み込み」を押します。設定を残すため、拡張機能は削除しないでください。

## コピー

商品詳細ページで右側の**フローティングボタン**かツールバーの**拡張機能アイコン**をクリックし、メモなどに貼り付けます。Chrome の拡張機能メニューからアイコンを固定できます。

### 貼り付け結果

上の商品のURLから `?utm_source=readme` が削除され、商品番号 `014384440` はそのまま残ります。

```text
[特力屋] 泰國DKW 提把收納籃 沉穩灰 L
https://www.trplus.com.tw/p/014384440
```

ボタンはドラッグで移動でき、位置は自動保存されます。下の例では商品名の横に移動しました。

![商品名とハートアイコンの間に移動したコピーボタン](screenshots/chrome-drag.png)

## 設定

Chrome の拡張機能メニューでこの拡張機能の**オプション**を開きます。変更は自動保存されます。

| 項目 | 初期値 | 機能 |
| --- | --- | --- |
| フローティングボタン | オン | 非表示にするか、位置をリセットします。非表示でもツールバーからコピーできます。 |
| ストア名 | オン | 商品名の前にストア名を角括弧で囲んで付けます。 |
| URLの後の空行 | オン | 続けて貼り付けた商品を区切るため、URLの後に改行を2つ追加します。 |
| 完了通知 | 2 秒 | オフ、または1、2、3、5秒から選べます。 |
| 対応サイト | すべてオン | サイト別に設定します。オフにすると両方のコピー方法が無効になります。 |

<details>
<summary>設定画面全体を表示</summary>

![コピー形式のプレビューと10サイトの個別スイッチがある日本語設定画面](screenshots/chrome-settings-ja.png)

</details>

## 対応サイト

PChome 24h · momo · Shopee Taiwan · Yahoo Shopping Taiwan · Books.com.tw<br>
Eslite Online · ETMall · Coupang Taiwan · TRPLUS · Ruten

Chrome の言語に応じて日本語、繁体字中国語、簡体字中国語、英語、韓国語、フランス語、スペイン語で表示します。その他の言語では英語になります。商品名は翻訳されません。

## よくある質問

### ボタンが見えない、または商品名が違う場合は？

検索結果やカテゴリページは対象外です。ボタンが見えない場合はサイトとボタンの設定を確認し、読み込み完了を待ってください。サイトの変更、ログイン画面、認証画面は商品判定に影響する場合があります。特定の色やサイズを共有するときは、整理後のURLを開いて確認してください。

### ストア名を付けずにコピーできますか？

ストア名の追加をオフにすると商品名とURLの2行になります。次の商品をすぐ下に貼るには、空行の追加もオフにします。

### 追跡パラメーターと商品番号はどうなりますか？

一般的な追跡パラメーターを削除します。プレリリース版では Shopee のリンクを `/product/{shopId}/{itemId}` に整理し、Yahoo の `gdsale.asp` では `gdid` を確認します。正規URLが別の商品を指す場合は現在の商品のURLを使います。

### プライバシーと制限

商品情報はブラウザ内で処理し、設定は端末に保存します。拡張機能が商品情報を外部サービスに送信することはありません。クリップボードの権限は書き込みのみです。

## 開発

ツールバーから `background/` のサービスワーカーを呼び出します。両方のボタンが `content/` でコピー処理を行います。`core/` がページを判定し、`parsers/` のサイト別モジュールと連携して商品名とURLを検証します。`options/` は設定を `chrome.storage.local` に保存します。

Node.js 24 で確認しました。 ビルド不要でソースを直接読み込めます。リポジトリのルートで Node.js を使って次のコマンドを実行します。自動テストはページと Chrome API を模擬します。実サイトの確認手順は次の文書にあります。 [テスト計画](../TEST_PLAN.md)

```bash
node --test tests/test-*.js
```

## 変更履歴

**[v1.0.1 · プレリリース版](https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.1)** · 2027-01-01<br>
商品リンクの検証と Shopee・Yahoo の商品判定を改善し、7言語に対応しました。オフにしたコピー設定は更新後も維持されます。

**[v1.0.0 · 安定版](https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.0)** · 2026-11-26<br>
10サイトと2つのコピー方法に対応。表示言語は英語と繁体字中国語です。

[変更履歴を見る](../CHANGELOG.md) · [すべてのバージョン](https://github.com/7mentori/Shopping-Link-Copier/releases)

---

作者 · [7mentori](https://github.com/7mentori)　/　ライセンス · [MIT](../LICENSE)
