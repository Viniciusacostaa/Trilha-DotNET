import { spawn } from "node:child_process";

const mode = process.argv[2];
if (!["dev", "build", "start"].includes(mode)) throw new Error("Comando Next.js inválido.");
const args = [mode, ...(mode === "start" ? [] : ["--webpack"]), ...process.argv.slice(3)];

// No Windows, # no caminho interfere na resolução de recursos do Webpack.
// O caminho curto do diretório mantém os mesmos arquivos acessíveis ao Next.
const useShortPath = process.platform === "win32" && process.cwd().includes("#");
const child = useShortPath
  ? spawn("cmd.exe", ["/d", "/s", "/c", `for %I in (".") do @cd /d "%~sI" && node node_modules/next/dist/bin/next ${args.join(" ")}`], {
      stdio: "inherit", windowsVerbatimArguments: true,
    })
  : spawn(process.execPath, ["node_modules/next/dist/bin/next", ...args], { stdio: "inherit" });
child.on("error", error => { console.error(error); process.exitCode = 1; });
child.on("exit", code => { process.exitCode = code ?? 1; });
