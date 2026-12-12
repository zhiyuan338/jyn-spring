import {original, examples, paragraphs, fieldsFor, generate, makePrompt, makeTopicPrompt} from './text.js'
import {makeCard} from './card.js'

const $ = selector => document.querySelector(selector)
const article = $('article'), picker = $('#picker'), dialog = $('dialog'), form = $('form')
const copy = $('#copy'), copyPrompt = $('#copy-prompt'), status = $('#status')
const promptText = $('#prompt-text'), promptToggle = $('#toggle-prompt')
const topicOptions = $('#topic-options'), keywords = $('#keywords')
const pageSize = 8
let page = 0, current = examples[0], draft, deck = [], feedback

function animate(element, name) {
  element.classList.remove(name)
  void element.offsetWidth
  element.classList.add(name)
}

function showFeedback(message = '') {
  clearTimeout(feedback)
  copy.classList.remove('ok')
  copyPrompt.classList.remove('ok')
  $('#copy span').textContent = '复制全文'
  $('#copy-prompt span').textContent = '复制提示词'
  status.textContent = message
  if (message) feedback = setTimeout(() => showFeedback(), 2600)
}

function togglePicker(open) {
  $('.library').classList.toggle('open', open)
  picker.setAttribute('aria-expanded', open)
  if (open) $('#choices').scrollTop = 0
}

function choice(item) {
  const button = document.createElement('button')
  button.className = 'choice'
  button.setAttribute('aria-pressed', item === current)
  button.textContent = item.title
  button.onclick = () => {
    select(item)
    const focus = picker.offsetWidth ? picker : $('.choice[aria-pressed=true]')
    focus.focus({preventScroll:true})
  }
  return button
}

function showPage(index) {
  page = index
  const start = index * pageSize
  $('#items').replaceChildren(...examples.slice(start, start + pageSize).map(choice))
  for (const [i, button] of [...$('nav').children].entries()) {
    button.setAttribute('aria-current', i === page ? 'page' : 'false')
  }
}

function select(item) {
  current = item
  showFeedback()
  togglePicker(false)
  $('#picker span').textContent = item.title
  updatePrompt()
  $('#pinned').replaceChildren(choice(original))
  if (draft) $('#pinned').append(choice(draft))
  const position = examples.indexOf(item)
  showPage(position < 0 ? page : Math.floor(position / pageSize))
  const labels = new Map(fieldsFor(item))
  article.replaceChildren(...paragraphs(item).map(parts => {
    const paragraph = document.createElement('p')
    parts.forEach((part, index) => {
      if (index % 2 === 0) return paragraph.append(part)
      const slot = document.createElement('span')
      slot.setAttribute('role','button')
      slot.tabIndex = 0
      slot.onkeydown = event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          edit(part)
        }
      }
      slot.className = 'slot'
      slot.textContent = item.values[part]
      slot.title = '修改' + labels.get(part)
      slot.onclick = () => edit(part)
      paragraph.append(slot)
    })
    return paragraph
  }))
  const count = Array.from(generate(item).replace(/\s/g, '')).length
  $('#count').textContent = count + ' 字'
  animate(article, 'fresh')
}

for (let i = 0; i < Math.ceil(examples.length / pageSize); i++) {
  const button = document.createElement('button')
  button.textContent = i + 1
  button.setAttribute('aria-label', '第 ' + (i + 1) + ' 页')
  button.onclick = () => showPage(i)
  $('nav').append(button)
}
picker.onclick = () => togglePicker(picker.getAttribute('aria-expanded') !== 'true')
document.addEventListener('pointerdown', e => {
  if (!e.target.closest('.library')) togglePicker(false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('.library.open')) {
    togglePicker(false)
    picker.focus()
  }
})
$('#random').onclick = () => {
  deck = deck.filter(item => item !== current)
  if (!deck.length) deck = examples.filter(item => item !== current)
  const [next] = deck.splice(Math.floor(Math.random() * deck.length), 1)
  select(next)
  animate($('#random svg'), 'spin')
}

function fieldInput([key, title]) {
  const label = document.createElement('label')
  const input = document.createElement('textarea')
  input.name = key
  input.rows = 1
  input.required = true
  input.maxLength = 240
  input.placeholder = current.values[key]
  input.value = current.values[key]
  input.oninput = () => input.setCustomValidity(input.value.trim() ? '' : '请填写' + title)
  label.append(title, input)
  return label
}

function edit(key) {
  $('#inputs').replaceChildren(...fieldsFor(current).map(fieldInput))
  $('#clear').textContent = '清空填写'
  if (!dialog.open) dialog.showModal()
  $('#inputs').scrollTop = 0
  if (key) {
    const input = form.elements[key]
    input.focus({preventScroll:true})
    input.select()
    input.scrollIntoView({block:'center'})
  }
}
$('#custom').onclick = () => edit()
$('#close').onclick = $('#cancel').onclick = () => dialog.close()
$('#clear').onclick = () => {
  if ($('#clear').textContent === '恢复填写') return edit()
  form.reset()
  for (const input of form.querySelectorAll('textarea')) input.setCustomValidity('')
  $('#clear').textContent = '恢复填写'
  form.elements.major_decision.focus()
}
form.onsubmit = event => {
  event.preventDefault()
  const fields = fieldsFor(current)
  const values = Object.fromEntries(fields.map(([key]) => [key, form.elements[key].value.trim().replace(/[\r\n]+/g, ' ')]))
  dialog.close()
  if (fields.every(([key]) => values[key] === current.values[key])) return
  draft = {title:'我的填写', values, format:current.format}
  select(draft)
  $('#custom').focus({preventScroll:true})
}

function updatePrompt() {
  promptText.textContent = topicOptions.hidden ? makePrompt(current) : makeTopicPrompt(keywords.value)
}

function setTopicMode(enabled) {
  showFeedback()
  topicOptions.hidden = !enabled
  $('#rewrite-help').hidden = enabled
  $('#rewrite-mode').setAttribute('aria-pressed', !enabled)
  $('#topic-mode').setAttribute('aria-pressed', enabled)
  updatePrompt()
  if (enabled) keywords.focus()
}
$('#rewrite-mode').onclick = () => setTopicMode(false)
$('#topic-mode').onclick = () => setTopicMode(true)
keywords.oninput = () => {
  showFeedback()
  updatePrompt()
}

function togglePrompt(open) {
  promptText.hidden = !open
  promptToggle.setAttribute('aria-expanded', open)
  $('#toggle-prompt span').textContent = open ? '收起提示词' : '查看提示词'
}
promptToggle.onclick = () => togglePrompt(promptText.hidden)

async function copyText(button, text, source) {
  const item = current
  const stale = () => item !== current || (source === promptText && text !== promptText.textContent)
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    if (stale()) return
    const area = document.createElement('textarea')
    area.value = text
    area.style.cssText = 'position:fixed;opacity:0;left:0;top:0'
    document.body.append(area)
    area.select()
    let ok = false
    try { ok = document.execCommand('copy') } catch {}
    area.remove()
    if (!ok) {
      if (source === promptText) togglePrompt(true)
      getSelection().selectAllChildren(source)
      return showFeedback('已选中内容，请手动复制')
    }
  }
  if (stale()) return
  showFeedback()
  button.classList.add('ok')
  button.querySelector('span').textContent = '已复制'
  feedback = setTimeout(() => showFeedback(), 1800)
}
copy.onclick = () => copyText(copy, generate(current), article)
copyPrompt.onclick = () => copyText(copyPrompt, promptText.textContent, promptText)

const imageDialog = $('#image-dialog')
$('#dismiss').onclick = () => imageDialog.close()
imageDialog.onclose = () => {
  $('#card-image').removeAttribute('src')
  $('#download').removeAttribute('href')
}
$('#save').onclick = async () => {
  try {
    const item = current
    const image = await makeCard(item)
    if (item !== current) return
    $('#card-image').src = image
    $('#download').href = image
    $('#download').download = '琴春定型文-' + item.title + '.png'
    imageDialog.showModal()
    $('.image-scroll').scrollTop = 0
  } catch {
    showFeedback('图片生成失败，请复制全文')
  }
}
select(current)
