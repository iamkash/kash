import { cp } from "node:fs/promises";

await cp("out/biography/index.html", "out/biography.html");
