# task-board

タスクを管理するアプリ。

## 機能

- テキスト入力でタスクを追加する。
- チェックボックスで完了・未完了を切り替える。完了済みのタスクはグレーで表示する。
- タスクを削除する。
- 左端のつまみをドラッグして、タスクの順番を上下に変更する。キーボード(スペースキーと矢印キー)でも操作できる。
- タスクはブラウザのローカルストレージ(キー: `task-board.tasks`)に保存し、再読み込みしても残る。

## 技術スタック

- React / Vite / JavaScript(TypeScriptは使わない)
- スタイルは通常のCSS
- 並べ替えは dnd-kit(`@dnd-kit/core`、`@dnd-kit/sortable`)

## ファイル構成

- `index.html`: 入り口のHTML
- `src/main.jsx`: Reactの起動
- `src/App.jsx`: タスクの状態管理、保存と読み込み、画面
- `src/TaskItem.jsx`: タスク1件の表示とドラッグ用のつまみ
- `src/index.css`: スタイル

## 動作確認

- `npm install`: 初回のみ、必要なパッケージを入れる
- `npm run dev`: 開発用サーバーを起動し、表示されたURLをブラウザで開く
- `npm run build`: 本番用のビルドが通るか確認する
- 自動テストはまだない。

## 言語

- 返答は必ず日本語で行う。

## 公開

- 公開先: https://masakihrs-ai.github.io/task-board/ (GitHub Pages)
- `main` にプッシュすると、`.github/workflows/deploy.yml` がビルドして自動で公開する。
- GitHubの Settings → Pages で、Source を「GitHub Actions」にしておく必要がある。
- `/task-board/` の下で公開されるため、`vite.config.js` の `base: './'` を消さない。

## Git

- 機能の追加や修正が終わり、動作を確認できたら、きりのよいところでコミットする。
- ユーザーの「セーブして」は「コミットして」の意味として扱う。
- コミットメッセージは日本語で、何を変えたかが分かるように書く。
