// Shared layout for the create and edit pages
const FormPage = (titleText) => {
  const container = document.createElement('main')
  container.classList.add('form-page')

  const backButton = document.createElement('button')
  backButton.textContent = '← Back'
  backButton.classList.add('back-button')
  backButton.addEventListener('click', () => {
    window.navigate('/') // Navigate back to the main page
  })
  container.appendChild(backButton)

  const title = document.createElement('h1')
  title.textContent = titleText
  container.appendChild(title)

  // Inline message, used instead of alerts
  const message = document.createElement('p')
  message.classList.add('form-message')
  message.setAttribute('role', 'alert')
  container.appendChild(message)

  return {
    container,
    showMessage: (text) => {
      message.textContent = text
    },
  }
}

export default FormPage
