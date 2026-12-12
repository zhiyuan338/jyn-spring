import {paragraphs, original} from './text.js'

const font = 'system-ui, "PingFang SC", "Microsoft YaHei", sans-serif'

export async function makeCard(item) {
  const styles = getComputedStyle(document.documentElement)
  const colorOf = name => styles.getPropertyValue('--' + name).trim()
  const ink = colorOf('ink'), link = colorOf('link')
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  const avatar = document.querySelector('.mascot img')
  await avatar.decode()
  const lines = []
  let y = 177
  ctx.font = '28px ' + font
  const segmenter = new Intl.Segmenter('zh', {granularity:'grapheme'})
  for (const paragraph of paragraphs(item)) {
    let x = 72
    paragraph.forEach((part, i) => {
      const value = i % 2 ? item.values[part] : part
      const color = i % 2 ? link : ink
      for (const {segment} of segmenter.segment(value)) {
        const width = ctx.measureText(segment).width
        if (x + width > 874 && !/^[，。！？、：）」』]/.test(segment)) {
          y += 48
          x = 72
        }
        if (x === 72 && segment === ' ') continue
        lines.push({segment, x, y, color})
        x += width
      }
    })
    y += 78
  }
  const height = y + 6
  canvas.width = 1920
  canvas.height = height * 2
  ctx.scale(2, 2)
  ctx.fillStyle = colorOf('tint')
  ctx.fillRect(0, 0, 960, height)
  ctx.lineWidth = 3
  ctx.strokeStyle = colorOf('border')
  ctx.fillStyle = 'white'
  ctx.beginPath()
  ctx.roundRect(24, 24, 912, height - 48, 23)
  ctx.fill()
  ctx.stroke()
  ctx.drawImage(avatar, 64, 39, 107, 72)
  ctx.fillStyle = ink
  ctx.font = 'bold 30px ' + font
  ctx.fillText('琴春 Jyn ', 181, 89)
  let x = 181 + ctx.measureText('琴春 Jyn ').width
  for (const letter of document.querySelectorAll('h1 b span')) {
    ctx.fillStyle = getComputedStyle(letter).color
    ctx.fillText(letter.textContent, x, 89)
    x += ctx.measureText(letter.textContent).width
  }
  ctx.fillStyle = ink
  ctx.fillText(' 定型文', x, 89)
  ctx.font = '23px ' + font
  ctx.fillStyle = link
  ctx.textAlign = 'right'
  ctx.fillText(item === original ? '截图原文' : '二创文案 · 纯属玩梗', 888, 88)
  ctx.fillStyle = colorOf('border')
  ctx.fillRect(72, 119, 816, 2)
  ctx.textAlign = 'left'
  ctx.font = '28px ' + font
  for (const {segment, x, y, color} of lines) {
    ctx.fillStyle = color
    ctx.fillText(segment, x, y)
  }
  const url = canvas.toDataURL('image/png')
  if (!url.startsWith('data:image/png')) throw new Error('Image too large')
  return url
}
