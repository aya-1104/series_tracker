const SeriesForm = ({ series = {}, onSubmit }) => {
  const form = document.createElement('form')
  form.classList.add('series-form')

  // Helper function to create labeled inputs
  const createLabeledInput = (labelText, inputElement) => {
    const label = document.createElement('label')
    label.classList.add('form-group')
    const text = document.createElement('span')
    text.textContent = labelText
    label.append(text, inputElement)
    form.appendChild(label)
    return label
  }

  const createNumberInput = (value) => {
    const input = document.createElement('input')
    input.type = 'number'
    input.required = true
    input.value = value || 0
    return input
  }

  // Title input
  const titleInput = document.createElement('input')
  titleInput.type = 'text'
  titleInput.required = true
  titleInput.maxLength = 100 // Same limit as the database
  titleInput.value = series.title || ''
  createLabeledInput('Title', titleInput).classList.add('full-width')

  // Status dropdown
  const statusDropdown = document.createElement('select')
  const statuses = ['Plan to Watch', 'Watching', 'Dropped', 'Completed']
  statuses.forEach((status) => {
    const option = document.createElement('option')
    option.value = status
    option.textContent = status
    option.selected = series.status === status
    statusDropdown.appendChild(option)
  })
  createLabeledInput('Status', statusDropdown)

  const rankingInput = createNumberInput(series.ranking)
  createLabeledInput('Ranking', rankingInput)

  const lastEpisodeInput = createNumberInput(series.lastEpisodeWatched)
  lastEpisodeInput.min = 0
  createLabeledInput('Episodes watched', lastEpisodeInput)

  const totalEpisodesInput = createNumberInput(series.totalEpisodes)
  totalEpisodesInput.min = 0
  createLabeledInput('Total episodes', totalEpisodesInput)

  // Submit button
  const submitButton = document.createElement('button')
  submitButton.type = 'submit'
  submitButton.textContent = 'Save'
  submitButton.classList.add('primary-button')
  form.appendChild(submitButton)

  // You can't have watched more episodes than there are
  const checkEpisodes = () => {
    const exceeds = Number(lastEpisodeInput.value) > Number(totalEpisodesInput.value)
    lastEpisodeInput.setCustomValidity(exceeds ? 'This is more than the total episodes.' : '')
  }
  lastEpisodeInput.addEventListener('input', checkEpisodes)
  totalEpisodesInput.addEventListener('input', checkEpisodes)

  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    submitButton.disabled = true // Avoid saving twice
    await onSubmit({
      title: titleInput.value.trim(),
      status: statusDropdown.value,
      lastEpisodeWatched: parseInt(lastEpisodeInput.value, 10),
      totalEpisodes: parseInt(totalEpisodesInput.value, 10),
      ranking: parseInt(rankingInput.value, 10),
    })
    submitButton.disabled = false
  })

  return form
}

export default SeriesForm
