// Token estimate from the website brief: 5 tokens per 100 messages read, 2 per match
// (2% of messages match), 0.3 per match for drafted replies in Semi-auto and Autonomous,
// and 10 per customer chat in Autonomous.
export function monthlyTokens(groups: number, perDay: number, mode: number, chats: number): number {
  const messages = groups * perDay * 30
  let t = (messages / 100) * 5 + messages * 0.02 * 2
  if (mode > 0) t += messages * 0.02 * 0.3
  if (mode === 2) t += chats * 10
  return Math.round(t)
}
