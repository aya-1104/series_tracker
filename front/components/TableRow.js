import StatusDropdown from './StatusDropdown.js'
import EpisodeTracker from './EpisodeTracker.js'
import RankingControls from './RankingControls.js'
import IconButton from './IconButton.js'
import deleteSeries from '../utils/deleteSeries.js'

const TableRow = ({ series, reRenderTable }) => {
  const row = document.createElement('tr')

  const addCell = (content, className) => {
    const cell = document.createElement('td')
    if (className) cell.classList.add(className)
    cell.appendChild(content)
    row.appendChild(cell)
  }

  // Ranking
  addCell(RankingControls({ ranking: series.ranking, seriesId: series.id, reRenderTable }), 'ranking-cell')

  // Title (opens the edit page)
  const titleButton = document.createElement('button')
  titleButton.textContent = series.title
  titleButton.title = 'Edit'
  titleButton.addEventListener('click', () => {
    window.navigate(`edit/${series.id}`)
  })
  addCell(titleButton, 'title-cell')

  // Status (editable dropdown)
  addCell(StatusDropdown({ status: series.status, seriesId: series.id, reRenderTable }), 'status-cell')

  // Episodes (tracker)
  addCell(
    EpisodeTracker({
      lastEpisodeWatched: series.lastEpisodeWatched,
      totalEpisodes: series.totalEpisodes,
      seriesId: series.id,
      reRenderTable,
    }),
    'episodes-cell',
  )

  // Delete button
  const deleteButton = IconButton({
    icon: 'trash',
    label: `Delete ${series.title}`,
    onClick: async () => {
      if (!confirm(`Are you sure you want to delete "${series.title}"?`)) return
      try {
        await deleteSeries(series.id)
        reRenderTable() // Trigger table re-render
      } catch (error) {
        console.error('Failed to delete series:', error)
      }
    },
  })
  addCell(deleteButton, 'delete-cell')

  return row
}

export default TableRow
