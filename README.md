# ChaosZeroNightmareChallengeChecker

ゲーム「カオスゼロナイトメア」のシーズン挑戦課題をチェックし、LocalStorage に保存できる攻略補助サイトです。

## 技術スタック

- Next.js 16 (App Router)
- StyleX（全画面移行の PoC）
- TypeScript 6
- next-intl（日本語メッセージファイル経由）
- Vitest / Playwright
- pnpm

## StyleX PoC

アプリ全体のスタイルを StyleX に移行し、Tailwind CSS を削除しています。
StyleX の Babel / PostCSS 設定は Next.js の開発・本番ビルドで共通です。
コンポーネントの単体テストでは StyleX をモックし、生成 CSS と画面表示は Playwright で確認します。

## 開発コマンド

```bash
pnpm install
pnpm dev
pnpm lint
pnpm build
pnpm test:unit
pnpm test:e2e
```
