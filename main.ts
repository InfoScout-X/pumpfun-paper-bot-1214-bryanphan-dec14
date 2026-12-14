// Paper-replay entrypoint for the Dec 14 sprint.
//
// The house grader runs `node /bot/main.ts`, sends a hello (10 SOL paper
// capital, position/order caps, fees, 2-slot latency), then one batch per
// slot carrying Create/Trade/Complete events, marks, and fills, and reads
// back a list of paper orders per batch. Everything is simulated: this
// bot holds no wallet and makes no network calls.
//
// Wiring only - the vendored SDK shim in vendor/makefun-bot.ts (copied
// byte for byte from the kit) handles the protocol, strategy.ts decides.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy } from './strategy.ts';

const strategy = createStrategy();

await runBot({
  onBatch: (state, batch) => strategy.onBatch(state, batch),
});
