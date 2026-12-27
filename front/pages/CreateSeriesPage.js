import FormPage from '../components/FormPage.js'
import SeriesForm from '../components/SeriesForm.js'
import createSeries from '../utils/createSeries.js'

const CreateSeriesPage = (parentElement) => {
  const { container, showMessage } = FormPage('Add series')

  const form = SeriesForm({
    onSubmit: async (formData) => {
      try {
        await createSeries(formData)
        window.navigate('/') // Navigate back to the main page
      } catch (error) {
        console.error('Failed to create series:', error)
        showMessage('Could not save. Check that the title is not already in your list.')
      }
    },
  })
  container.appendChild(form)

  return {
    render: () => {
      parentElement.innerHTML = ''
      parentElement.appendChild(container)
    },
  }
}

export default CreateSeriesPage
