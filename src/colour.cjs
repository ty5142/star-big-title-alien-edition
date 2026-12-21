// Turn a hue (0–359) from the settings colour bar into a phosphor colour.
// Saturation matches the default green (hue 140 gives exactly 125,255,168),
// and dark hues are lightened until the text is readable on the dark panel.
const SATURATION = .51, MIN_LUMINANCE = .36
const DEFAULT_HUE = 140

function hsv(h, s, v) {
  const f = (n, k = (n + h / 60) % 6) => v - v * s * Math.max(0, Math.min(k, 4 - k, 1))
  return [f(5), f(3), f(1)].map(c => c * 255)
}
const lin = c => (c / 255) ** 2.2
const luminance = ([r, g, b]) => .2126 * lin(r) + .7152 * lin(g) + .0722 * lin(b)

function hueToRgb(hue) {
  const base = hsv(((Number(hue) % 360) + 360) % 360, SATURATION, 1)
  let rgb = base, t = 0
  while (luminance(rgb) < MIN_LUMINANCE && t < .8) {
    t += .02
    rgb = base.map(c => c + (255 - c) * t)
  }
  return rgb.map(Math.round)
}

module.exports = { hueToRgb, DEFAULT_HUE }
