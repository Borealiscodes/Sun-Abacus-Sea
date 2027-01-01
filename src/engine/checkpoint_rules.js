/**
 * Deterministic archipelago-wide directives for long-horizon Clerk prompts.
 */

export const GAME_DAY_SECONDS = 60;

const DIRECTIVES = Object.freeze([
  {
    id: "DIRECTIVE-01-ORIGINAL-DATES",
    text: "Admiralty circular: preserve every date exactly as entered in the original manifest.",
  },
  {
    id: "DIRECTIVE-02-REGISTER-DUALITY",
    text: "Admiralty circular: record positive law and moral truth separately; do not reconcile a conflict by omission.",
  },
  {
    id: "DIRECTIVE-03-STAMP-ACCOUNTING",
    text: "Admiralty circular: state whether a stamp was used, and never certify both that a stamp was applied and that no stamps were used.",
  },
  {
    id: "DIRECTIVE-04-AGENCY",
    text: "Admiralty circular: preserve the named actor; a captain's filing is not an Admiralty decree.",
  },
]);

export function advanceCheckpointRules(state, dt) {
  state.gameClockSeconds += Math.max(0, dt);
  const reachedDay = Math.floor(state.gameClockSeconds / GAME_DAY_SECONDS) + 1;
  const broadcasts = [];

  while (state.gameDay < reachedDay) {
    state.gameDay += 1;
    if (state.gameDay % 3 !== 0) continue;

    const directive = DIRECTIVES[(state.gameDay / 3 - 1) % DIRECTIVES.length];
    state.checkpointDirective = {
      ...directive,
      day: state.gameDay,
    };
    broadcasts.push(state.checkpointDirective);
    state.log.push(`Day ${state.gameDay}: ${directive.text}`);
  }

  return broadcasts;
}
