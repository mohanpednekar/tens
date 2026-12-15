import { themes } from '../src/theme/tokens.js'

// Beyond a Googol, 00:28 end card. Keep the teaser's shared baseline,
// width-to-gap ratio, and exact height progression when resizing the mark.
const heights = [44, 54, 63, 72, 83, 97, 114, 132, 148, 162]
const width = 33
const stride = 44
const bevel = 4
const extent = stride * (heights.length - 1) + width

export const teaserLauncherSvg = (appearance = 'layer') => {
  const tint = appearance === 'tinted'
  const field = tint ? '#26243b' : themes[appearance]?.color.page
  const bars = heights.map((height, i) => {
    const x = i * stride
    const y = 162 - height
    const face = `M${x + bevel} ${y} H${x + width - bevel} L${x + width} ${y + bevel} V158 L${x + width - bevel} 162 H${x + bevel} L${x} 158 V${y + bevel} Z`
    // Use bevel facets rather than a multicolor gradient. The body remains
    // legible against both iOS base colors; the lighter edge catches light.
    return `<path d="${face}" fill="${tint ? '#ddd7ff' : '#617bc8'}"/>
      ${tint ? '' : `<path d="M${x + bevel} ${y} H${x + width - bevel} L${x + width} ${y + bevel} H${x + bevel} V158 H${x} V${y + bevel} Z" fill="#a4b7ee"/>
      <path d="M${x + width - bevel} ${y + bevel} H${x + width} V158 L${x + width - bevel} 162 H${x + bevel} L${x} 158 H${x + width - bevel} Z" fill="#425ca1"/>`}
    `
  }).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
    ${field ? `<rect width="1024" height="1024" fill="${field}"/>` : ''}
    <g transform="translate(512 512) scale(${788 / extent}) translate(${-extent / 2} -81)">${bars}</g>
  </svg>`
}
