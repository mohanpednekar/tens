import { themes } from '../src/theme/tokens.js'

// Convert the palette's flat sRGB tokens to the Icon Composer document's
// Display P3 encoding without changing their appearance.
const solid = hex => {
  const linear = hex.slice(1).match(/../g).map(pair => {
    const channel = parseInt(pair, 16) / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  const toDisplayP3 = [
    [0.822462, 0.177538, 0],
    [0.033194, 0.966806, 0],
    [0.017083, 0.072397, 0.910520],
  ]
  const encoded = toDisplayP3.map(row => {
    const v = row.reduce((sum, multiplier, i) => sum + multiplier * linear[i], 0)
    return (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055).toFixed(5)
  })
  return { solid: `display-p3:${encoded.join(',')},1.00000` }
}

export const iosComposerIcons = [
  { bundle: 'AppIcon', image: 'Signal.png', name: 'Teaser Glass Bars', glass: true },
  { bundle: 'AppIcon-PowerOfTen', image: 'PowerOfTen.png', name: '10 to the power of n' },
]

export const buildIOSIconComposition = ({ image, name, glass }) => ({
  // No appearance is the Light / Default annotation in Icon Composer.
  'fill-specializations': [
    { value: solid(themes.light.color.page) },
    { appearance: 'dark', value: solid(themes.dark.color.page) },
  ],
  groups: [{
    layers: [{
      'fill-specializations': [
        { value: glass ? 'automatic' : solid(themes.light.color.accent) },
        { appearance: 'dark', value: 'automatic' }, // original ink in the PNG
        { appearance: 'tinted', value: { solid: 'extended-gray:1.00000,1.00000' } },
      ],
      'image-name': image,
      name,
    }],
  }],
  'supported-platforms': { squares: 'shared' },
})
