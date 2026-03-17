# YTSC - YouTube Shorts Closer

YouTube の「Shorts」を時間帯で制限し、集中力を維持するための Chrome 拡張機能です。

## 機能

- **時間制限**: 指定した時刻まで Shorts をブロック（例: 16時まで制限 → 16時以降は視聴可）
- **常時ブロック**: 24時間 Shorts をブロック
- **タブ自動クローズ**: `youtube.com/shorts/` を開いた場合、制限時間内ならタブを自動で閉じる
- **非表示**: ホーム・サイドバー・検索結果から Shorts を非表示

## インストール方法

### Chrome ウェブストア（申請後）

ストアから「YTSC」で検索してインストール。

### 開発者モードでローカルインストール

1. このリポジトリをクローン
2. Chrome で `chrome://extensions` を開く
3. 「開発者モード」を有効化
4. 「パッケージ化されていない拡張機能を読み込む」→ `YTSC` フォルダを選択

## アイコンの準備

- `icon.png` … 48×48 推奨（16・48 で使用）
- `icon128.png` … 128×128（ストア掲載に必須）

## プライバシーポリシー

[プライバシーポリシー（privacy-policy.html）](https://kujira-watanabe.github.io/YTSC/privacy-policy.html)

---

## GitHub Pages でプライバシーポリシーを公開する

1. リポジトリの **Settings** → **Pages**
2. **Source**: Deploy from a branch
3. **Branch**: main / root
4. 保存後、数分で `https://kujira-watanabe.github.io/YTSC/privacy-policy.html` からアクセス可能になります。

## ライセンス

MIT
