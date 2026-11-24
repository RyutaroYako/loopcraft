import { defineConfig } from "vite-plus";

// lint.options でなく環境変数で渡すのは、tsrs-lint に --runExternalCode を渡す設定項目が Oxlint にまだ無いため
// (voidzero-dev/vite-plus#3476)。渡さないと tsconfig.app.json の contentMappers が tsconfig のエラーになる
process.env.TSRS_LINT_RUN_EXTERNAL_CODE = "1";

export default defineConfig({
  run: {
    tasks: {
      // pack した dist/cli.mjs を動かさないのは、直すたびに pack し直すことになるため。
      // エディタは apps/web/dist を使うので、先に組み立てる
      cli: {
        command: "node apps/cli/src/cli.ts",
        cache: false,
        dependsOn: ["@loopcraft/web#build"],
      },
    },
  },
  fmt: {
    ignorePatterns: [
      // packages/core/scripts/generate-json-schema.ts の生成物
      "packages/core/loopcraft.schema.json",
      // .vue を vize fmt に任せるのは、oxfmt が <input> などの空要素に /> を付け、vize の lint (vue/html-self-closing) とぶつかるため
      "**/*.vue",
    ],
  },
  lint: {
    plugins: ["typescript", "unicorn", "oxc", "import"],
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
      "import/consistent-type-specifier-style": ["error", "prefer-top-level"],
      "typescript/consistent-type-imports": "error",
    },
    options: { typeAware: true, typeCheck: true },
  },
  test: {
    projects: [
      "packages/*",
      "apps/cli",
      "apps/web/vite.config.ts",
      "apps/web/vite.browser.config.ts",
    ],
    coverage: {
      provider: "v8",
      // .vue を測らないのは、Vize が開発時に足す CSS の差し込みや HMR のコードまで <style> の行に対応づけて数え、
      // 書いたコードと関係なく割合が上下するため。画面はブラウザでのテストで確かめる
      include: ["packages/core/src/**/*.ts", "apps/cli/src/**/*.ts", "apps/web/src/**/*.ts"],
      exclude: ["**/*.test.ts", "**/testing/**", "apps/cli/src/cli.ts", "apps/web/src/main.ts"],
      reporter: ["text", "json", "json-summary"],
      // 全体だけでなく、パッケージごとにも下回らないようにする
      thresholds: {
        lines: 90,
        functions: 90,
        branches: 90,
        statements: 90,
        "packages/core/src/**": { lines: 90, functions: 90, branches: 90, statements: 90 },
        "apps/cli/src/**": { lines: 90, functions: 90, branches: 90, statements: 90 },
        "apps/web/src/**": { lines: 90, functions: 90, branches: 90, statements: 90 },
      },
    },
  },
});
