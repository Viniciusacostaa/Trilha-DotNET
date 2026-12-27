import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const source = readFileSync("roadmap_csharp_dotnet_completo.md", "utf8").replace(/\r\n/g, "\n");
const generated = readFileSync("src/data/roadmap.ts", "utf8");
const nodes = JSON.parse(generated.split("export const roadmap: RoadmapNode[] = ")[1].trim().replace(/;$/, ""));
assert.equal(nodes.filter(n => n.kind === "topic").length, 30);
const branches = nodes.filter(n => n.kind === "branch");
assert.equal(new Set(branches.map(n => n.branchGroup)).size, 10);
for (const group of new Set(branches.map(n => n.branchGroup))) {
  if (group !== "4B") assert.ok(branches.filter(n => n.branchGroup === group).length >= 3);
}
const markdown = nodes.map(n => n.markdown).join("\n");
const codeBlocks = source.match(/```[^\n]*\n[\s\S]*?```/g) ?? [];
for (const block of codeBlocks) assert.ok(markdown.includes(block), "Bloco de código ausente");
const videoLinks = source.match(/https?:\/\/[^\s)]+youtube[^\s)]*|https?:\/\/[^\s)]*youtube[^\s)]*/g) ?? [];
for (const link of videoLinks) assert.ok(markdown.includes(link), `Link ausente: ${link}`);
for (const node of branches) {
  assert.ok(nodes.some(n => n.id === node.trigger), `Gatilho ausente: ${node.id}`);
}
console.log(`Conteúdo verificado: ${nodes.length} cartões, ${codeBlocks.length} blocos e ${videoLinks.length} links.`);
