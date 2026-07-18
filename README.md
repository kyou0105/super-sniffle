# メモ帳アプリ（Electron版）

デスクトップアプリとして動作する、シンプルな自動保存メモ帳です。

## ファイル構成

```
memo-app/
├── package.json   … アプリの設定と依存関係
├── main.js        … メインプロセス（ウィンドウの生成）
├── preload.js      … レンダラーとメインプロセスの橋渡し（今回はほぼ未使用）
├── index.html      … 画面のHTML構造
├── style.css        … 見た目（ダークモード・レスポンシブ対応）
└── renderer.js       … 入力監視・自動保存のロジック
```

## セットアップ手順（VS Code のターミナルで実行）

1. Node.js がインストールされていることを確認してください（未インストールなら https://nodejs.org/ から入れてください）。

2. このフォルダに移動して依存パッケージをインストールします。

   ```bash
   cd memo-app
   npm install
   ```

3. アプリを起動します。

   ```bash
   npm start
   ```

   デスクトップアプリのウィンドウが立ち上がります。

## 動作の仕組み

- `renderer.js` が `textarea` の入力を監視し、400ms入力が止まったタイミングで `localStorage` に保存します。
- Electronの画面（レンダラープロセス）はブラウザと同じChromiumエンジンなので、`localStorage` がそのまま使えます。
- OSのダークモード設定（`prefers-color-scheme`）に自動で追従します。
- ウィンドウのサイズを変えても中身がぴったりフィットするレイアウトです。

## 配布用アプリ（.exe や .app）を作りたい場合

`electron-builder` を追加することで、ダブルクリックで起動できる実行ファイルを作成できます。

```bash
npm install --save-dev electron-builder
```

`package.json` に以下を追記してビルドします。

```json
"scripts": {
  "start": "electron .",
  "dist": "electron-builder"
}
```

```bash
npm run dist
```

ビルドが完了すると `dist/` フォルダに実行ファイルが生成されます。
