import updateRanking from '../utils/updateRanking.js'
import IconButton from './IconButton.js'

const RankingControls = ({ ranking, seriesId, reRenderTable }) => {
  const container = document.createElement('div')
  container.classList.add('ranking-controls')

  const vote = async (direction) => {
    try {
      await updateRanking(seriesId, direction)
      reRenderTable()
    } catch (error) {
      console.error('Failed to update ranking:', error)
    }
  }

  const num = document.createElement('span')
  num.textContent = ranking

  const buttons = document.createElement('div')
  buttons.classList.add('buttons')
  buttons.append(
    IconButton({ icon: 'up', label: 'Raise ranking', onClick: () => vote('upvote') }),
    IconButton({ icon: 'down', label: 'Lower ranking', onClick: () => vote('downvote') }),
  )

  container.append(num, buttons)
  return container
}

export default RankingControls
