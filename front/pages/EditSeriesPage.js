import FormPage from '../components/FormPage.js'
import SeriesForm from '../components/SeriesForm.js'
import getSeriesById from '../utils/getSeriesById.js'
import updateSeries from '../utils/updateSeries.js'

const EditSeriesPage = (parentElement, seriesId) => {
  const { container, showMessage } = FormPage('Edit series')

  // Fetch the series data
  const fetchSeries = async () => {
    try {
      const series = await getSeriesById(seriesId)
      const form = SeriesForm({
        series,
        onSubmit: async (formData) => {
          try {
            await updateSeries(seriesId, formData)
            window.navigate('/') // Navigate back to the main page
          } catch (error) {
            console.error('Failed to update series:', error)
            showMessage('Could not save. Check that the title is not already in your list.')
          }
        },
      })
      container.appendChild(form)
    } catch (error) {
      console.error('Failed to fetch series:', error)
      showMessage('Could not load this series.')
    }
  }

  fetchSeries()

  return {
    render: () => {
      parentElement.innerHTML = ''
      parentElement.appendChild(container)
    },
  }
}

export default EditSeriesPage
