// Leaderboard kit - one player's leaderboard data, for their own export:
// their personal bests (with the ghost id each points at; fetch a replay with
// leaderboard-read { action: 'ghost' }), their newest submissions (accepted or
// not, with the reason), and any ban on them.
export const EXPORT_SUBMISSIONS_MAX = 1000;

export async function exportPlayer(db, userGuid) {
  const { rows: entries } = await db.query(
    `SELECT board, ruleset, period, score, splits, meta, game_version, display_name, ghost_id, created_at, updated_at
       FROM lb_entries WHERE user_guid = $1 ORDER BY board, period, ruleset`,
    [userGuid],
  );
  const { rows: submissions } = await db.query(
    `SELECT board, ruleset, score, accepted, reason, game_version, created_at
       FROM lb_submissions WHERE user_guid = $1 ORDER BY created_at DESC LIMIT $2`,
    [userGuid, EXPORT_SUBMISSIONS_MAX + 1],
  );
  const { rows: bans } = await db.query('SELECT reason, created_at FROM lb_bans WHERE user_guid = $1', [userGuid]);
  return {
    entries,
    submissions: submissions.slice(0, EXPORT_SUBMISSIONS_MAX),
    submissionsTruncated: submissions.length > EXPORT_SUBMISSIONS_MAX,
    ban: bans[0] ?? null,
  };
}
