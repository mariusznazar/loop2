import { spawn } from "node:child_process";

function openerOf(url) {
  if (process.platform === "win32") return ["cmd", ["/c", "start", "", url]];
  return [process.platform === "darwin" ? "open" : "xdg-open", [url]];
}

// Resolves to why the command failed, or to null where it ended with 0. `cmd /c start` tells of a
// browser that did not open by its exit code alone, a missing `xdg-open` by the error of the launch.
function launchFailure(command, args) {
  return new Promise((resolve) => {
    try {
      const child = spawn(command, args, {
        stdio: "ignore",
        windowsHide: true,
      });
      child.once("error", (error) => resolve(error.message));
      child.once("exit", (code, signal) =>
        resolve(
          code === 0
            ? null
            : `${command} ended with ${signal ?? `exit code ${code}`}`,
        ),
      );
      child.unref();
    } catch (error) {
      resolve(error.message);
    }
  });
}

/**
 * Opens `url`, a page this computer serves, in the default browser. Where that fails, it says so on
 * the error output with the reason and never rejects, so the page stays served at its address.
 */
export async function openInBrowser(url, [command, args] = openerOf(url)) {
  const reason = await launchFailure(command, args);
  if (reason !== null)
    console.error(
      `The browser did not open: ${reason}. The page is still served at ${url}`,
    );
}
