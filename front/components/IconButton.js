// Button with only an icon; the label is read by screen readers and shown on hover
const IconButton = ({ icon, label, onClick }) => {
  const button = document.createElement('button')
  button.classList.add('icon-button')
  button.setAttribute('aria-label', label)
  button.title = label
  const image = document.createElement('img')
  image.src = `./static/${icon}.svg`
  image.alt = ''
  button.appendChild(image)
  button.addEventListener('click', onClick)
  return button
}

export default IconButton
