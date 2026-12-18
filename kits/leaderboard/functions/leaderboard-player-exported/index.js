// Leaderboard kit - runs when a player asks for a copy of their data
// (GET /api/<app>/auth/player/export). Declared with `hooks: [user_exported]`;
// what it returns goes into their export. auth: member, and it refuses any
// call the platform didn't trigger, so nobody can read another player's
// history through it.
// Kit-owned (sealed).
import { exportPlayer } from '../_lib/leaderboard/export.js';

export default async function leaderboardPlayerExported(ctx, { db }) {
  const trigger = ctx.trigger;
  if (!trigger || trigger.type !== 'user_exported' || !trigger.userGuid) {
    return { error: 'This runs when a player exports their data.' };
  }
  return exportPlayer(db, String(trigger.userGuid));
}
