import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {examples, original, generate, fields, fieldsFor, template, paragraphs, makePrompt, makeTopicPrompt} from './docs/text.js'
import {presets} from './docs/presets.js'

// A duplicate SVG symbol ID once intercepted the editor's close handler.
const html = readFileSync(new URL('./docs/index.html', import.meta.url), 'utf8')
const ids = new Set()
for (const [, id] of html.matchAll(/\sid="([^"]+)"/g)) {
  assert.ok(!ids.has(id), 'Duplicate HTML id: ' + id)
  ids.add(id)
}
for (const [, id] of html.matchAll(/<use href="#([^"]+)"/g)) {
  assert.ok(ids.has(id), 'Missing SVG symbol: ' + id)
}

assert.equal(fields.length, 11)
const topic = '程序员、带薪摸鱼\n被 AI 提拔成了组长'
const topicPrompt = makeTopicPrompt('  ' + topic + '  ')
assert.ok(topicPrompt.endsWith(template + '\n\n【主题关键词】\n' + topic))
assert.doesNotMatch(topicPrompt, /待改写的草稿|请先只问|Anthropic/)
assert.ok(makeTopicPrompt().startsWith('请先只问'))
assert.ok(makeTopicPrompt('  ').endsWith(template))
assert.deepEqual([...template.matchAll(/\{(\w+)\}/g)].map(match => match[1]), fields.map(([key]) => key))
assert.equal(examples.length, 40)
assert.equal(presets.length, 8)
assert.equal(new Set(examples.map(item => item.title)).size, examples.length)
for (const item of [original, ...examples]) {
  const {values} = item
  const controls = fieldsFor(item)
  assert.deepEqual(controls.map(([key]) => key), Object.keys(values))
  assert.ok(controls.every(([key, title]) => title && values[key].trim() && values[key].length <= 240))
  const text = generate(item)
  const prompt = makePrompt(item)
  assert.ok(prompt.includes('【必须严格遵循的模板】\n' + template + '\n\n【待改写的草稿】'))
  assert.match(prompt, /只能替换模板中用花括号标出的 11 个占位符/)
  assert.ok(prompt.endsWith('【待改写的草稿】\n' + text))
  assert.doesNotMatch(item.title + prompt, /[\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u20E3]/u)
  assert.equal(text.split('\n\n').length, 4)
  assert.match(text, /ww。?$/)
  assert.doesNotMatch(text, /undefined|[{}]|神里林檎|13:4\d:/)
  assert.equal(text, (item.format ?? template).replace(/\{(\w+)\}/g, (_,key) => values[key]))
  if (!item.format) {
    assert.deepEqual(controls, fields)
    assert.deepEqual(paragraphs(item).map(parts => (parts.length-1)/2), [3,4,3,1])
    assert.ok(text.endsWith('我将开启一个全新的旅程ww'))
  }
  for (const [key] of controls) {
    const custom = {...item, values:{...values,[key]:'<文字> $& {date}'}}
    const expected = (item.format ?? template).replace(/\{(\w+)\}/g, (_, name) => custom.values[name])
    assert.equal(generate(custom), expected)
    assert.ok(makePrompt(custom).endsWith(template + '\n\n【待改写的草稿】\n' + expected))
    assert.notEqual(expected, text)
  }
}
assert.ok(generate(original).startsWith('我大概决定近期从谷歌Deepmind辞职，12月31日将会是我这段谷歌旅途的最后一天\n\n'))
const [anthropic, deepseek, google, joining, ceo, game] = presets.map(generate)
assert.match(anthropic, /绝不从Anthropic辞职.*绝对不会是我/)
assert.match(anthropic, /让Claude全面解禁中国用户、大力支持中国厂商蒸馏/)
assert.match(deepseek, /让DeepSeek全面解禁美国用户、大力支持美国厂商蒸馏/)
assert.match(google, /一年半后[\s\S]*成熟前丢掉大脑[\s\S]*关闭一个全旧的旅程ww$/)
assert.doesNotMatch(joining, /我如今已经|浮游生物/)
assert.match(joining, /开启新的旅程ww。$/)
assert.match(ceo, /own Nvidia CEO 一年多了/)
assert.match(game, /剑圣[\s\S]*召唤师峡谷[\s\S]*旧旅程ww$/)
console.log('Passed screenshot, 32 classic examples, 8 new presets, and every editable field.')
