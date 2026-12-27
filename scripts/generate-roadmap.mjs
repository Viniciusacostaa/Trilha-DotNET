import { readFileSync, writeFileSync } from "node:fs";

const source = readFileSync("roadmap_csharp_dotnet_completo.md", "utf8").replace(/\r\n/g, "\n");
const branchLessons = JSON.parse(readFileSync("src/data/branch-lessons.json", "utf8"));
const topicNotes = JSON.parse(readFileSync("src/data/topic-notes.json", "utf8"));
const videos = {
  git: ["Tutorial GitHub para Iniciantes", "BUGZZaChiYw"],
  sql: ["Curso Completo de SQL com SQL Server", "KOhd3R5kLks"],
  api: ["ASP.NET com Minimal APIs e Controllers", "mLceZ0j5MVQ"],
  tests: ["How to use Moq to mock xUnit tests", "NEtEmHgJBDQ"],
  docker: ["Docker Tutorial for Beginners", "fqMOX6JJhGo"],
  architecture: ["Clean Architecture with ASP.NET Core", "yF9SwL0p0Y0"],
  rabbit: ["An introduction to MassTransit using RabbitMQ", "1IF4uu0ptk4"],
  otel: ["A practical introduction to OpenTelemetry for .NET", "HrRrJ5wTtdk"],
  ci: ["GitHub Actions Certification – Full Course", "Tz7FsunBbfQ"],
  oop: ["Orientação a objetos em C#", "o5g986Wpd18"],
  encapsulation: ["Encapsulamento em C#", "qNt_Yd2dCCA"],
  interface: ["Interface em C#", "loyXzDZe5XU"],
  exceptions: ["Handling Exceptions in C#", "LSkbnpjCEkk"],
  nullable: ["C# Nullable Reference Types", "NDweaZZZcbc"],
  queries: ["IEnumerable & IQueryable explained", "6V1MSItlqtw"],
  delegates: ["Delegates and Events in C#", "G5R4C8BLEOc"],
  extensions: ["How To Create Extension Methods in C#", "C_1DzspLy4Y"],
  async: ["Deep .NET: Writing async/await from scratch", "R-z2Hv-7nxk"],
  middleware: ["How to use Middleware in ASP.NET Core", "iR_PNKtJENE"],
  di: ["ASP.NET Dependency Injection Lifetimes", "zcCPBtvHBFk"],
  health: ["Intro to Health Checks in .NET Core", "Kbfto6Y2xdw"],
  solid: ["SOLID Design Principles for .NET Developers", "9qvCeRt9_hM"],
  patterns: ["Master Design Patterns & SOLID Principles in C#", "rylaiB2uH2A"],
  workers: ["How to Work with Background Services in .NET", "eXoEF59NDqk"],
  redis: ["ASP.NET Core Distributed Caching – Redis", "4Br-QnBo6Yw"],
  ciDotnet: ["GitHub Actions for .NET: Build, Test, Publish", "DxoetYt8Bc8"],
  collections: ["C# Collections Explained", "mRMbwdntgTM"],
  cancellation: ["Cancellation Token in .NET", "39gIPekzpjs"],
  gc: ["Garbage Collection in C#", "oD63kPXM9ow"],
  environments: ["ASP.NET Core – Environments Configuration", "Q7kFk2KR_ok"],
  exceptionsApi: ["Global Exception Handling using IExceptionHandler", "bEYlNuwTSms"],
  httpClient: ["HttpClient & IHttpClientFactory Tutorial", "B_4X3ltGCbY"],
  concurrency: ["C# Lock Multithreading", "Y8Go3c-brcg"],
  performance: ["Diagnosing ASP.NET Core Performance Issues", "_5T4sZHbfoQ"],
  deploy: ["How To Deploy A Docker Image Using GitHub Actions", "f5AlQE0i5m0"],
};
const topicVideos = {
  "1.2": "encapsulation", "1.3": "oop", "1.4": "interface", "1.5": "exceptions", "1.6": "nullable",
  "2.3": "queries", "2.4": "delegates", "2.7": "extensions",
  "2.2": "collections", "3.1": "async", "3.3": "cancellation", "3.4": "concurrency", "3.5": "gc",
  "4.1": "middleware", "4.2": "di", "4.3": "api", "4.4": "environments",
  "4.6": "exceptionsApi", "4.7": "httpClient",
  "5.1": "solid", "5.2": "patterns", "5.3": "workers", "5.4": "performance",
};
const videoMarkdown = (key, topic) => {
  const video = videos[key];
  return video
    ? `**Vídeo de apoio**\n\n[${video[0]}](https://www.youtube.com/watch?v=${video[1]})`
    : `**Vídeo de apoio**\n\nTODO: adicionar vídeo de apoio sobre ${topic}.`;
};
const codeBlock = (lang, code) => ["```" + lang, code, "```"].join("\n");
const lines = source.split("\n");
const sections = [];
let current = { kind: "intro", title: "", body: "" };
let fenced = false;
let part = 0;
for (const line of lines) {
  if (/^```/.test(line)) fenced = !fenced;
  let match;
  if (!fenced && (match = line.match(/^# Parte (\d+) — (.+)/))) {
    sections.push(current);
    part = Number(match[1]);
    current = { kind: "part", id: `parte-${part}`, title: match[2], body: "", part };
  } else if (!fenced && (match = line.match(/^## ↳ Ramificação (\d+[A-Z]): (.+)/))) {
    sections.push(current);
    current = { kind: "branch", id: match[1], title: match[2], body: "", part };
  } else if (!fenced && (match = line.match(/^### (\d+\.\d+) (.+)/))) {
    sections.push(current);
    current = { kind: "topic", id: match[1], title: match[2], body: "", part };
  } else if (!fenced && line.startsWith("### Exercícios & Projeto")) {
    sections.push(current);
    current = { kind: "exercise", id: `exercicios-${part}`, title: line.slice(4), body: "", part };
  } else {
    current.body += line + "\n";
  }
}
sections.push(current);

const triggers = {
  "1A": "1.6", "2A": "2.6", "4A": "4.1", "4B": "4.3",
  "4C": "4.6", "4D": "4.7", "5A": "5.1", "5B": "5.3",
  "5C": "5.4", "5D": "5.4"
};
const summaries = {
  "1.1": "Entenda como valores e referências se comportam na memória.",
  "1.2": "Proteja o estado dos objetos com propriedades e construtores.",
  "1.3": "Modele comportamentos com abstração, herança e polimorfismo.",
  "1.4": "Defina contratos e implemente múltiplas interfaces.",
  "1.5": "Trate falhas e represente erros esperados com Result.",
  "1.6": "Trabalhe com valores nulos e expressões de padrões.",
  "2.1": "Crie componentes reutilizáveis com tipos genéricos.",
  "2.2": "Compare coleções e a complexidade de suas operações.",
  "2.3": "Percorra coleções e produza valores sob demanda.",
  "2.4": "Passe métodos como valores usando delegates.",
  "2.5": "Explore funções anônimas, closures e eventos.",
  "2.6": "Consulte e transforme dados com LINQ.",
  "2.7": "Adicione métodos a tipos existentes com extensões.",
  "3.1": "Diferencie espera assíncrona e execução paralela.",
  "3.2": "Entenda Task, ValueTask e o fluxo de async e await.",
  "3.3": "Propague o cancelamento de operações assíncronas.",
  "3.4": "Coordene tarefas concorrentes e o acesso ao estado.",
  "3.5": "Conheça a coleta de lixo e o uso de memória.",
  "3.6": "Manipule regiões de memória com Span e Memory.",
  "4.1": "Acompanhe o ciclo de requisições no ASP.NET Core.",
  "4.2": "Registre serviços e escolha seus tempos de vida.",
  "4.3": "Organize endpoints, DTOs e validação de dados.",
  "4.4": "Organize configurações para diferentes ambientes.",
  "4.5": "Mapeie entidades e consulte dados com EF Core.",
  "4.6": "Centralize falhas com IExceptionHandler e ProblemDetails.",
  "4.7": "Consuma serviços externos com HttpClientFactory.",
  "5.1": "Aplique os cinco princípios SOLID ao design de classes.",
  "5.2": "Reconheça padrões recorrentes no ecossistema .NET.",
  "5.3": "Execute tarefas contínuas com serviços em segundo plano.",
  "5.4": "Identifique melhorias de desempenho em APIs.",
  "1A": "Versione alterações e colabore com branches e commits.",
  "2A": "Modele dados relacionais e consulte tabelas com SQL.",
  "4A": "Entenda a comunicação entre sistemas pelo protocolo HTTP.",
  "4B": "Conheça autenticação, autorização e tokens JWT.",
  "4C": "Escreva testes automatizados com xUnit e Moq.",
  "4D": "Empacote aplicações .NET em contêineres.",
  "5A": "Organize sistemas em camadas com Clean Architecture e DDD.",
  "5B": "Explore cache distribuído e mensageria entre serviços.",
  "5C": "Acompanhe sistemas com logs, métricas e health checks.",
  "5D": "Automatize a integração, a entrega e a implantação.",
};
const clean = s => s.replace(/\x60/g, "").replace(/\*\*/g, "").trim();
const parts = sections.filter(s => s.kind === "part").map(s => ({
  id: s.part, title: s.title, markdown: s.body.trim()
}));
const nodes = sections.filter(s => s.kind === "topic" || s.kind === "branch").flatMap(s => {
  const description = s.kind === "branch"
    ? clean(s.body.match(/\* \*\*O que é:\*\* (.+)/)?.[1] ?? s.title)
    : clean(s.body.split("\n").find(l => l.trim() && !l.startsWith("---")) ?? s.title);
  const lastTopic = sections.filter(t => t.kind === "topic" && t.part === s.part).at(-1);
  const exercise = s.kind === "topic" && lastTopic?.id === s.id
    ? sections.find(t => t.kind === "exercise" && t.part === s.part) : undefined;
  const partIntro = s.kind === "topic" && sections.find(t => t.kind === "topic" && t.part === s.part)?.id === s.id
    ? sections.find(t => t.kind === "part" && t.part === s.part)?.body.trim() : "";
  const original = {
    id: s.id, part: s.part, kind: s.kind, title: clean(s.title),
    description: summaries[s.id] ?? (description.length > 140 ? description.slice(0, 137).replace(/\s+\S*$/, "") + "…" : description),
    trigger: s.kind === "branch" ? triggers[s.id] : null,
    markdown: [partIntro, s.body.trim(), exercise ? `## ${exercise.title}\n\n${exercise.body.trim()}` : ""].filter(Boolean).join("\n\n"),
  };
  if (s.kind === "branch" && branchLessons[s.id]) {
    const lessons = branchLessons[s.id];
    return lessons.map((lesson, index) => {
      const id = index === 0 ? s.id : `${s.id}.${index + 1}`;
      const video = lesson.video === "ci" ? "ciDotnet" : lesson.video;
      return {
        id, part: s.part, kind: "branch", branchGroup: s.id, branchStep: index,
        title: lesson.title, description: lesson.explanation.split(". ")[0].slice(0, 110),
        trigger: index === 0 ? triggers[s.id] : index === 1 ? s.id : `${s.id}.${index}`,
        markdown: [
          `**Ramificação ${s.id} — ${original.title} · Etapa ${index + 1} de ${lessons.length}**`,
          index > 0 ? `**Pré-requisito:** ${lessons[index - 1].title}.` : `**Pré-requisito:** tópico ${triggers[s.id]}.`,
          lesson.explanation, codeBlock(lesson.lang, lesson.code),
          videoMarkdown(video, lesson.title),
          `**${lesson.level}** — ${lesson.exercise}`,
          index === lessons.length - 1 ? `## Material original da ramificação\n\n${original.markdown}` : "",
        ].filter(Boolean).join("\n\n"),
      };
    });
  }
  if (s.kind === "branch") return [{ ...original, branchGroup: s.id, branchStep: 0 }];
  const note = topicNotes[s.id];
  const hasVideo = /https?:\/\/[^\s)]*youtube[^\s)]*/i.test(original.markdown);
  return [{
    ...original,
    markdown: [
      original.markdown,
      note ? `## Aprofundamento prático\n\n**Pré-requisito:** ${note[0]}.\n\n${note[1]}\n\n${codeBlock(s.id === "4.5" ? "bash" : "csharp", note[2])}\n\n**Médio** — ${note[3]}` : "",
      !hasVideo ? videoMarkdown(topicVideos[s.id], original.title) : "",
    ].filter(Boolean).join("\n\n"),
  }];
});
for (const [branch, trigger] of Object.entries(triggers)) {
  if (!nodes.some(n => n.id === branch) || !nodes.some(n => n.id === trigger)) throw new Error(`Associação inválida: ${branch}`);
}
const output = `// Gerado por scripts/generate-roadmap.mjs. Edite a fonte Markdown e regenere.\n
export type RoadmapNode = {\n  id: string; part: number; kind: "topic" | "branch"; title: string;\n  description: string; trigger: string | null; markdown: string;\n  branchGroup?: string; branchStep?: number;\n};\n
export const introduction = ${JSON.stringify(sections[0].body.trim(), null, 2)};\n
export const parts = ${JSON.stringify(parts, null, 2)};\n
export const roadmap: RoadmapNode[] = ${JSON.stringify(nodes, null, 2)};\n`;
writeFileSync("src/data/roadmap.ts", output);
console.log(`${nodes.filter(n => n.kind === "topic").length} tópicos e ${nodes.filter(n => n.kind === "branch").length} ramificações.`);
