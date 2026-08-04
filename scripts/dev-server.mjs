import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const nextCli = require.resolve("next/dist/bin/next");
const received = process.argv.slice(2);
const forwarded = [];

for (let index = 0; index < received.length; index += 1) {
  const argument = received[index];
  if (argument === "--strictPort") continue;
  if (argument === "--host") {
    forwarded.push("--hostname");
    if (received[index + 1]) forwarded.push(received[++index]);
    continue;
  }
  forwarded.push(argument);
}

const server = spawn(process.execPath, [nextCli, "dev", ...forwarded], {
  stdio: "inherit",
  env: process.env,
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => server.kill(signal));
}

server.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code ?? 1);
});
