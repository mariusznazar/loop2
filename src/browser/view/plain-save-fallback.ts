/**
 * The page's way out where a packed save is refused (D-207): a server of an earlier version, or a
 * proxy on the way, that takes no gzip. The account client remembers nothing between its calls
 * (D-117), so the page remembers here, until it is loaded anew, that saves go plain.
 */
import type { AccountClient } from "../account-api.js";

/**
 * The client whose save, at the first refusal of a packed save that fits in a plain body, sends
 * the same save again as plain JSON right after that answer and sends plain from then on. A save
 * too large for a plain body goes packed also then, and its refusal is a failed save. `onRefused`
 * is told the status of the first refusal of a packed save, once.
 */
export function withPlainSaveFallback(
  client: AccountClient,
  onRefused: (status: number) => void,
): AccountClient {
  let plain = false;
  let told = false;
  return {
    ...client,
    async saveGame(submission) {
      const outcome = await (plain
        ? client.saveGame(submission, { plain })
        : client.saveGame(submission));
      if (outcome.kind !== "failed" || outcome.packedRefusal === undefined)
        return outcome;
      const { status, fitsPlain } = outcome.packedRefusal;
      if (!told) {
        told = true;
        onRefused(status);
      }
      if (!fitsPlain) return outcome;
      plain = true;
      return client.saveGame(submission, { plain });
    },
  };
}
