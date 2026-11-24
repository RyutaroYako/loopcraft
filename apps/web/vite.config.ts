import vize from "@vizejs/vite-plugin";
import { defineConfig, lazyPlugins } from "vite-plus";

export default defineConfig({
  // ルートからの絶対パスにしないのは、GitHub Pages では /loopcraft/ の下で配信され、CLI の serve ではルートで配信されるため
  base: "./",
  plugins: lazyPlugins(() => [vize()]),
  vue: {
    linter: { preset: "opinionated" },
    // 既定の並べ替えを使わないのは、class を先頭に置く書き方が崩れ、属性の順で読める役割が分からなくなるため
    formatter: { attributeSortOrder: "as-written", selfCloseVoidElements: false },
  },
  css: { transformer: "lightningcss" },
  test: {
    name: "web",
    environment: "jsdom",
    // CSS をすべて処理しないのは、ロジックのテストは見た目を確かめず、処理を待つ分だけ遅くなるため
    css: { include: [/tokens\.css/] },
    exclude: ["**/node_modules/**", "**/*.browser.test.ts"],
  },
});
