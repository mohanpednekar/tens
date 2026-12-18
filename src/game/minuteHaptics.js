// Min It's haptic rules, kept free of game imports so the app's startup bundle can
// carry them without the tournament code. The phone (MinuteTournament.jsx) and the
// Apple Watch app (src/watch) both play them.

// The running round opens with a start buzz, gives a quiet tick each second, then a
// stronger alternating pair in the final ten seconds. Callers gate prep, visibility and
// player settings.
export const getMinuteClockPulse = seconds => {
  if (!Number.isInteger(seconds) || seconds < 1 || seconds > 60) return null
  if (seconds === 60) return 'start'
  if (seconds > 10) return 'tap'
  return seconds % 2 === 0 ? 'light' : 'medium'
}

// A match result for one player: 'win', 'loss' or 'tie', or 'none' when the referee
// named no winner (fewer than two players finished).
export const getMinuteOutcome = (results, me) => {
  if (!results.winners.length) return 'none'
  if (!results.winners.includes(me)) return 'loss'
  return results.winners.length > 1 ? 'tie' : 'win'
}

// The buzz when a round ends. A solo round (null) has no opponent, so it ends on the
// win buzz; a match with no winner ends without one.
export const getMinuteResultPulse = outcome => {
  if (outcome === 'none') return null
  return outcome === 'loss' || outcome === 'tie' ? outcome : 'win'
}
