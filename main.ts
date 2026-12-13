import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Nenek's beef rendang: simmer past the split till coconut oil sizzles and fries the beef dark, glossy, caramel-sweet — then hide the last piece behind the rice cooker before Dad 'tidies' it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
