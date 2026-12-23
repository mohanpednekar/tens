let playing = false
let revision = 0

export const setWebAdPlaying = next => {
  if (playing !== next) {
    playing = next
    revision++
  }
}
export const webAdPauseState = () => ({ playing, revision })
