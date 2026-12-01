import { fileURLToPath } from "node:url";

// geist を依存に入れないのは、next を peerDependency に持ち、npm が Next.js まで入れるため。
// ソースから動かしても、ビルド後の dist から動かしても 1 つ上に fonts がある
const fontDir = new URL("../fonts/", import.meta.url);

export const BUNDLED_FONT_FILES = ["Geist-Variable.ttf", "GeistMono-Variable.ttf"].map((name) =>
  fileURLToPath(new URL(name, fontDir)),
);
