const people = {
  Mara: '#ffb199', Ito: '#a8c7ff', Noor: '#b9e6c9', Sol: '#e3c4ff',
}
const issues = [
  { key: 'HRB-142', name: 'Offline sync', tag: 'Sync engine', who: 'Mara', fixed: false },
  { key: 'HRB-141', name: 'Search results lose their scroll position', tag: 'Desktop', who: 'Ito', fixed: false },
  { key: 'HRB-139', name: 'Offline banner covers the compose button', tag: 'Mobile', who: 'Noor', fixed: false },
  { key: 'HRB-138', name: 'Export a project as Markdown', tag: 'Desktop', who: 'Sol', fixed: false },
  { key: 'HRB-136', name: 'Keyboard focus skips the filter menu', tag: 'Desktop', who: 'Ito', fixed: true },
  { key: 'HRB-133', name: 'Time zone is wrong in weekly digest', tag: 'Mobile', who: 'Noor', fixed: false },
  { key: 'HRB-131', name: 'Large attachments stall the upload queue', tag: 'Sync engine', who: 'Mara', fixed: false },
  { key: 'HRB-128', name: 'Offline edits show the wrong author', tag: 'Sync engine', who: 'Sol', fixed: true },
  { key: 'HRB-127', name: 'Show who is viewing an issue', tag: 'Desktop', who: 'Ito', fixed: false },
  { key: 'HRB-125', name: 'Long titles overflow on small screens', tag: 'Mobile', who: 'Noor', fixed: true },
  { key: 'HRB-122', name: 'Remember the last opened project', tag: 'Desktop', who: 'Sol', fixed: false },
  { key: 'HRB-119', name: 'Merge duplicate labels', tag: 'Desktop', who: 'Mara', fixed: false },
]

const main = document.getElementById('main')
let query = ''

const icon = {
  search: '<svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 13.5 13.5"/></svg>',
  back: '<svg viewBox="0 0 16 16"><path d="M9.5 3.5 5 8l4.5 4.5"/></svg>',
  tick: '<svg viewBox="0 0 16 16"><path d="M3.5 8.5 6.5 11.5 12.5 5"/></svg>',
  ring: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5"/></svg>',
}
const avatar = who => `<span class="who" style="background:${people[who]}">${who[0]}</span>`
const label = issue => issue.fixed ? 'Fixed' : 'Open'

function row(issue) {
  const main = issue.key === 'HRB-142'
  return `<button class="row" data-key="${issue.key}" data-layer="${main ? 'issue' : issue.key.toLowerCase()}">
    <span class="key">${issue.key}</span><span class="name">${issue.name}</span><span class="tag">${issue.tag}</span>
    <span class="status ${issue.fixed ? 'fixed' : ''}"${main ? ' data-layer="status"' : ''}><span class="dot"></span>${label(issue)}</span>
    ${avatar(issue.who)}</button>`
}

function rows() {
  const found = issues.filter(issue => issue.name.toLowerCase().includes(query.toLowerCase()))
  return found.map(row).join('') || '<p class="none">No issues match.</p>'
}

function showList() {
  main.innerHTML = `<section class="view" data-layer="list-view">
    <header class="bar" data-layer="toolbar"><h1>Issues</h1>
      <label class="search" data-layer="search">${icon.search}<input placeholder="Search issues" spellcheck="false"></label></header>
    <div class="list" data-layer="list">${rows()}</div></section>`
  const input = main.querySelector('input')
  input.value = query
  input.addEventListener('input', () => {
    query = input.value
    main.querySelector('.list').innerHTML = rows()
  })
}

function showIssue(issue) {
  main.innerHTML = `<section class="view" data-layer="issue-view">
    <header class="bar" data-layer="toolbar"><button class="back" id="back">${icon.back}Issues</button></header>
    <div class="page">
      <article class="body" data-layer="body"><span class="key">${issue.key}</span><h1 data-layer="title">${issue.name}</h1>
        <p>Edits made without a connection should land in the right order when the device comes back. Right now a second device can overwrite them.</p>
        <p>Keep a small log of changes on the device, then replay it against the server copy.</p>
        <ul class="steps" data-layer="steps">
          <li>${icon.tick}Record changes while offline</li>
          <li>${icon.tick}Replay the log on reconnect</li>
          <li class="todo">${icon.ring}Show which edits are still waiting</li></ul>
        <div class="note" data-layer="comment">${avatar('Ito')}<div><strong>Ito</strong><span>2 hours ago</span>
          <p>Tested on the train this morning. Forty edits, no conflicts.</p></div></div></article>
      <aside class="facts" data-layer="facts"><dl>
        <dt>Status</dt><dd><button class="status" data-layer="status"></button></dd>
        <dt>Assignee</dt><dd>${avatar(issue.who)}${issue.who}</dd>
        <dt>Project</dt><dd>${issue.tag}</dd>
        <dt>Release</dt><dd>4.2</dd></dl></aside></div></section>`
  const status = main.querySelector('button.status')
  const paint = () => {
    status.classList.toggle('fixed', issue.fixed)
    status.innerHTML = `<span class="dot"></span>${label(issue)}`
  }
  paint()
  main.querySelector('#back').addEventListener('click', showList)
  status.addEventListener('click', () => {
    if (main.querySelector('.menu')) return
    const menu = document.createElement('div')
    menu.className = 'menu'
    menu.dataset.layer = 'menu'
    menu.innerHTML = [false, true].map(fixed => `<button data-layer="${fixed ? 'choose-fixed' : 'choose-open'}" class="${fixed ? 'fixed' : ''}">
      <span class="dot"></span>${fixed ? 'Fixed' : 'Open'}${fixed === issue.fixed ? icon.tick.replace('<svg', '<svg class="tick"') : ''}</button>`).join('')
    main.querySelector('.facts').append(menu)
    menu.querySelectorAll('button').forEach((button, fixed) => button.addEventListener('click', () => {
      issue.fixed = Boolean(fixed)
      menu.remove()
      paint()
      if (issue.fixed) toast('Marked as fixed')
    }))
  })
}

function toast(text) {
  const note = document.createElement('div')
  note.className = 'toast'
  note.dataset.layer = 'toast'
  note.innerHTML = icon.tick + text
  main.append(note)
  setTimeout(() => note.remove(), 1800)
}

main.addEventListener('click', event => {
  const target = event.target.closest('.row')
  if (target) showIssue(issues.find(issue => issue.key === target.dataset.key))
})
showList()
