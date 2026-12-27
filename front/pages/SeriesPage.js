import getSeriesList from '../utils/getSeriesList.js'
import Filters from '../components/Filters.js'
import Table from '../components/Table.js'

const SeriesPage = (parentElement) => {
  // State-like variables to hold series data and filters
  let series = null // null until the first response arrives
  let failed = false
  let filters = {
    search: '',
    status: '',
    sort: 'desc',
  }

  // Function to fetch the full list; filters are applied when rendering
  const fetchSeries = async () => {
    try {
      series = (await getSeriesList()) || [] // The API returns null when there are no series
      failed = false
    } catch (error) {
      failed = true
      console.error('Error fetching series:', error)
    }
    renderTable()
  }

  // Callback to handle filter changes
  const handleFilterChange = (newFilters) => {
    filters = { ...filters, ...newFilters }
    renderTable()
  }

  const getVisibleSeries = () => {
    const search = filters.search.trim().toLowerCase()
    const direction = filters.sort === 'asc' ? 1 : -1
    return series
      .filter((item) => item.title.toLowerCase().includes(search))
      .filter((item) => !filters.status || item.status === filters.status)
      .sort((a, b) => (a.ranking - b.ranking) * direction || a.title.localeCompare(b.title))
  }

  const createMessage = (text) => {
    const message = document.createElement('p')
    message.classList.add('message')
    message.textContent = text
    return message
  }

  // Function to render the table
  const renderTable = () => {
    const tableContainer = parentElement.querySelector('.table-container')
    if (!tableContainer) return // The user already moved to another page

    parentElement.querySelector('.series-count').textContent = series?.length || ''

    let content
    if (failed) {
      content = createMessage('Could not load your series. Check that the server is running.')
    } else if (!series) {
      content = createMessage('Loading…')
    } else if (!series.length) {
      content = createMessage('No series yet. Add the first one.')
    } else {
      const visible = getVisibleSeries()
      content = visible.length
        ? Table({ data: visible, reRenderTable: fetchSeries })
        : createMessage('No series match your search.')
    }
    tableContainer.replaceChildren(content)
  }

  // Render function to create the page structure
  const render = () => {
    parentElement.innerHTML = ''

    const container = document.createElement('main')
    container.classList.add('series-page')

    // Header: title, number of series and "Add series" button
    const header = document.createElement('header')
    header.classList.add('page-header')
    const title = document.createElement('h1')
    title.textContent = 'Series'
    const count = document.createElement('span')
    count.classList.add('series-count')
    title.appendChild(count)
    header.appendChild(title)

    const addNewButton = document.createElement('button')
    addNewButton.textContent = 'Add series'
    addNewButton.classList.add('primary-button')
    addNewButton.addEventListener('click', () => {
      // Navigate to the CreateSeriesPage
      window.navigate('create')
    })
    header.appendChild(addNewButton)
    container.appendChild(header)

    // Create and append the Filters component
    const filtersComponent = Filters({
      filters,
      onFilterChange: handleFilterChange,
    })
    container.appendChild(filtersComponent)

    // Create a container for the table
    const tableContainer = document.createElement('div')
    tableContainer.classList.add('table-container')
    container.appendChild(tableContainer)

    parentElement.appendChild(container)
    renderTable()
  }

  // Initial fetch
  fetchSeries()

  return {
    render,
  }
}

export default SeriesPage
