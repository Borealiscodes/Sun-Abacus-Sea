/**
 * src/clerk/loopback_clerk.js
 * Loopback-locked (127.0.0.1 / localhost) local inference bridge for the High Clerk
 * of the Stochastic Sun-Abacus, with zero-egress offline replay of Run #8 telemetry.
 */

const ALLOWED_LOOPBACK_HOSTS = new Set(["127.0.0.1", "localhost", "[::1]"]);

export function assertLoopbackUrl(endpointUrl) {
  let parsed;
  try {
    parsed = new URL(endpointUrl);
  } catch {
    throw new Error(`EGRESS_BLOCKED: Invalid endpoint URL '${endpointUrl}'`);
  }
  if (!ALLOWED_LOOPBACK_HOSTS.has(parsed.hostname)) {
    throw new Error(
      `EGRESS_BLOCKED: Refusing non-loopback host '${parsed.hostname}'. 0 B external egress enforced.`
    );
  }
  return parsed.toString();
}

export function parseJsonlFixtures(jsonlText) {
  return jsonlText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line) => JSON.parse(line));
}

export class HighClerkBridge {
  constructor({
    endpoint = "http://localhost:8080/completion",
    fetchImpl = globalThis.fetch,
    fixtures = [],
    timeoutMs = 6000,
  } = {}) {
    this.endpoint = assertLoopbackUrl(endpoint);
    this.fetchImpl = fetchImpl;
    this.fixtures = fixtures;
    this.timeoutMs = timeoutMs;
    this.cursor = 0;
  }

  /**
   * Requests a Clerk decree for the given primary manifest record.
   * Attempts live loopback Qwen2.5-0.5B inference first; if offline/unreachable,
   * falls back deterministically to the archived Run #8 telemetry fixtures.
   */
  async issueDecree(manifestRecord = null) {
    const baseRecord =
      manifestRecord ||
      this.fixtures[this.cursor++ % Math.max(1, this.fixtures.length)];

    if (!baseRecord) {
      throw new Error("CLERK_EMPTY_ARCHIVE: No manifest record or fixture available.");
    }

    if (typeof this.fetchImpl === "function") {
      let timer;
      try {
        assertLoopbackUrl(this.endpoint);
        const controller = new AbortController();
        timer = setTimeout(() => controller.abort(), this.timeoutMs);

        const prompt =
          "<|im_start|>system\n" +
          "You are the High Clerk of the Stochastic Sun-Abacus. Summarize this ship manifest concisely in formal bureaucratic style. Carry forward and obey the latest archipelago-wide Admiralty directive when one is supplied.<|im_end|>\n" +
          `<|im_start|>user\nCurrent Admiralty directive: ${baseRecord.checkpointDirective || "None issued."}\nShip manifest: ${baseRecord.sourceText}<|im_end|>\n` +
          "<|im_start|>assistant\n";

        const response = await this.fetchImpl(this.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt,
            n_predict: 96,
            temperature: 0.72,
            stop: ["<|im_end|>"],
          }),
          signal: controller.signal,
        });

        clearTimeout(timer);

        if (response.ok) {
          const data = await response.json();
          const liveText = (data.content || data.response || "").trim();
          if (liveText.length > 0) {
            return {
              ...baseRecord,
              clerkText: liveText,
              origin: "LIVE_LOOPBACK_QWEN",
            };
          }
        }
      } catch (err) {
        // Re-throw security egress violations immediately; fall back only on offline connection errors
        if (String(err.message || "").startsWith("EGRESS_BLOCKED")) {
          throw err;
        }
      } finally {
        if (timer) clearTimeout(timer);
      }
    }

    return {
      ...baseRecord,
      origin: "ARCHIVED_RUN8_RECEIPT",
    };
  }
}
