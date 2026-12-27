import incrementEpisode from '../utils/incrementEpisode.js'
import IconButton from './IconButton.js'

const EpisodeTracker = ({ lastEpisodeWatched, totalEpisodes, seriesId, reRenderTable }) => {
  const container = document.createElement('div')
  container.classList.add('episode-tracker')

  // Episode count with a thin progress bar below
  const progress = document.createElement('div')
  progress.classList.add('progress')
  const count = document.createElement('span')
  count.textContent = `${lastEpisodeWatched} / ${totalEpisodes}`
  const bar = document.createElement('div')
  bar.classList.add('progress-bar')
  const ratio = totalEpisodes ? Math.min(1, lastEpisodeWatched / totalEpisodes) : 0
  bar.style.setProperty('--progress', ratio)
  progress.append(count, bar)
  container.appendChild(progress)

  // Create the +1 button
  const incrementButton = IconButton({
    icon: 'plus',
    label: 'Mark next episode as watched',
    onClick: async () => {
      try {
        await incrementEpisode(seriesId)
        reRenderTable() // Trigger table re-render
      } catch (error) {
        console.error('Failed to increment episode:', error)
      }
    },
  })
  incrementButton.disabled = lastEpisodeWatched >= totalEpisodes
  container.appendChild(incrementButton)

  return container
}

export default EpisodeTracker
