import { execFileSync, spawnSync } from "node:child_process";
import { chmodSync, lstatSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

const disabled = ["HUSKY", "VP_GIT_HOOKS", "VITE_GIT_HOOKS"].some(
  (name) => process.env[name] === "0",
);
const preference = spawnSync("git", ["config", "--local", "--bool", "--get", "vp.hooks.disabled"], {
  cwd: root,
  encoding: "utf8",
});

if (!disabled && preference.stdout?.trim() !== "true") {
  let hooksPath;
  try {
    hooksPath = execFileSync("git", ["rev-parse", "--git-path", "hooks"], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    process.exit(0);
  }

  const hooksDir = resolve(root, hooksPath);
  const defaultHooksDir = resolve(
    root,
    execFileSync("git", ["-c", "core.hooksPath=", "rev-parse", "--git-common-dir"], {
      cwd: root,
      encoding: "utf8",
    }).trim(),
    "hooks",
  );

  if (hooksDir === defaultHooksDir) {
    const hook = resolve(hooksDir, "pre-commit");
    const forwarder =
      '#!/usr/bin/env sh\n[ "${HUSKY-}" = 0 ] || [ "${VP_GIT_HOOKS-}" = 0 ] || [ "${VITE_GIT_HOOKS-}" = 0 ] && exit 0\n[ "$(git config --local --bool --get vp.hooks.disabled)" = true ] && exit 0\nexec sh .vite-hooks/pre-commit "$@"\n';
    let existing;
    try {
      if (lstatSync(hook).isSymbolicLink()) {
        console.error(`Existing hook left unchanged: ${hook}`);
        process.exit(0);
      }
      existing = readFileSync(hook, "utf8").replaceAll("\r\n", "\n");
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }

    if (
      existing === undefined ||
      existing === "#!/usr/bin/env sh\nvp staged\n" ||
      existing === "#!/usr/bin/env sh\nexec sh .vite-hooks/pre-commit\n" ||
      existing ===
        '#!/usr/bin/env sh\n[ "${HUSKY-}" = 0 ] || [ "${VP_GIT_HOOKS-}" = 0 ] || [ "${VITE_GIT_HOOKS-}" = 0 ] && exit 0\nexec sh .vite-hooks/pre-commit "$@"\n' ||
      existing === forwarder
    ) {
      mkdirSync(hooksDir, { recursive: true });
      writeFileSync(hook, forwarder, { mode: 0o755 });
      chmodSync(hook, 0o755);
    } else {
      console.error(`Existing hook left unchanged: ${hook}`);
    }
  }
}
