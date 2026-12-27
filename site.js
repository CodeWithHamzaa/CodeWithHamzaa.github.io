const $ = (s, el = document) => el.querySelector(s)
const root = document.documentElement

// Theme: dark first, and the choice is remembered in this browser.
const themeButton = $('.theme')
const nameTheme = () => themeButton.setAttribute('aria-label', root.dataset.theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme')
nameTheme()
themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'
  nameTheme()
  try { localStorage.setItem('theme', root.dataset.theme) } catch { /* private window */ }
})

// The release slider in the first screen.
const stages = [
  { url: 'http://localhost:3000', open: 'Not open yet', sum: 'Rs. NaN', toast: '', says: 'It looks finished, but the total is broken and the database password is on the page. Drag to take it live.' },
  { url: 'http://localhost:3000', open: 'Not open yet', sum: 'Rs. 2,440', toast: '', says: 'I test it in a copy first. The total is right now, and tests keep it that way.' },
  { url: 'https://test.cornerbakery.example', open: 'Not open yet', sum: 'Rs. 2,440', toast: '', says: 'I lock it down. The password is off the page and encrypted, and the connection is secure.' },
  { url: 'https://test.cornerbakery.example', open: 'Not open yet', sum: 'Rs. 2,440', toast: 'Last backup 02:00, restore tested', says: 'I set up backups and restore one, to prove that they work before you need them.' },
  { url: 'https://cornerbakery.example', open: 'Open now', sum: 'Rs. 2,440', toast: 'New order received', says: 'Now it is live. You get orders, and written steps for running it.' },
]
const ship = $('.ship'), range = $('#stage'), stops = [...document.querySelectorAll('.stops button')]
function show(n) {
  const s = stages[n]
  ship.dataset.stage = n
  $('.url').textContent = s.url
  $('.open').textContent = s.open
  $('.sum').textContent = s.sum
  $('.toast').textContent = s.toast
  $('.says').textContent = s.says
  range.value = n
  range.style.setProperty('--p', `${n * 25}%`)
  range.setAttribute('aria-valuetext', stops[n].textContent)
  stops.forEach((b, i) => i === n ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'))
}
range.addEventListener('input', () => show(+range.value))
stops.forEach((b, i) => b.addEventListener('click', () => show(i)))
show(0)

// Try a live project without leaving the page.
const live = $('#live'), frame = $('iframe', live)
document.querySelectorAll('.try').forEach(b => b.addEventListener('click', () => {
  $('#livename').textContent = b.dataset.name
  $('a', live).href = b.dataset.src
  frame.title = `${b.dataset.name}, live`
  frame.src = b.dataset.src
  live.showModal()
}))
$('button', live).addEventListener('click', () => live.close())
live.addEventListener('close', () => { frame.src = 'about:blank' })

// Contact.
const mail = 'abdulhameeddev01@gmail.com'
$('#copy').addEventListener('click', async e => {
  const b = e.currentTarget
  try { await navigator.clipboard.writeText(mail); b.textContent = 'Email copied' } catch { b.textContent = 'Select the address to copy it' }
  setTimeout(() => { b.textContent = 'Copy email' }, 2500)
})
$('#ask').addEventListener('submit', e => {
  e.preventDefault()
  location.href = `mailto:${mail}?subject=${encodeURIComponent($('#need').value)}&body=${encodeURIComponent($('#msg').value)}`
})
