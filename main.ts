// Longest palindromic substring length per input line, in linear
// time with Manacher's algorithm over the line's characters.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "fs";

function longestPalindrome(line: string): number {
  const n = line.length;
  if (n === 0) return 0;
  // Odd radii: d1[i] = radius count of palindromes centered at i.
  const d1 = new Int32Array(n);
  let left = 0, right = -1, best = 1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 1 : Math.min(d1[left + right - i], right - i + 1);
    while (i - k >= 0 && i + k < n && line[i - k] === line[i + k]) k++;
    d1[i] = k--;
    if (i + k > right) { left = i - k; right = i + k; }
    if (2 * d1[i] - 1 > best) best = 2 * d1[i] - 1;
  }
  // Even radii: d2[i] = radius of palindromes centered between i-1 and i.
  const d2 = new Int32Array(n);
  left = 0; right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 0 : Math.min(d2[left + right - i + 1], right - i + 1);
    while (i - k - 1 >= 0 && i + k < n && line[i - k - 1] === line[i + k]) k++;
    d2[i] = k--;
    if (i + k > right) { left = i - k - 1; right = i + k; }
    if (2 * d2[i] > best) best = 2 * d2[i];
  }
  return best;
}

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const file = readdirSync(inputDir)[0];
const text = readFileSync(inputDir + "/" + file, "utf8");
const lines = text.split("\n");
if (lines.length && lines[lines.length - 1] === "") lines.pop();
const answers = lines.map((line) => String(longestPalindrome(line)));
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/" + file.replace(/\.in$/, ".out"),
  answers.length ? answers.join("\n") + "\n" : "");
