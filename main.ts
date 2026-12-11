const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const lines = fs.readFileSync("/input/" + name, "utf8").trim().split("\n");
const count = +lines[0];
const encode = (s: string) =>
  s.replace(/(.)\1*/g, (run: string) => run.length + run[0]);
const answer = lines.slice(1, 1 + count).map(encode).join("\n");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", answer + "\n");
