// Phosphor colour for the ship being flown, by manufacturer. Colours are
// sampled from the community chart of in-game manufacturer HUD tints (dark
// blues and reds lightened to stay readable). Matched first on
// the internal class-name prefix (stable across game languages), then on the
// localized manufacturer name. On foot, or for an unknown maker: green.
const GREEN = { key:'default', rgb:[125,255,168] }
const MAKERS = [
  { key:'rsi',      rgb:[163,147,255], prefix:['RSI'],        name:/roberts space/i },
  { key:'drake',    rgb:[255,161,56],  prefix:['DRAK'],       name:/drake/i },
  { key:'aegis',    rgb:[61,191,255],  prefix:['AEGS'],       name:/aegis/i },
  { key:'anvil',    rgb:[83,255,236], prefix:['ANVL'],       name:/anvil/i },
  { key:'origin',   rgb:[136,156,255], prefix:['ORIG'],       name:/origin/i },
  { key:'misc',     rgb:[90,193,255], prefix:['MISC'],       name:/musashi|\bmisc\b/i },
  { key:'crusader', rgb:[57,207,255], prefix:['CRUS'],       name:/crusader/i },
  { key:'argo',     rgb:[255,195,56], prefix:['ARGO'],       name:/argo/i },
  { key:'cnou',     rgb:[116,235,255], prefix:['CNOU'],       name:/consolidated outland/i },
  { key:'esperia',  rgb:[255,120,125], prefix:['ESPR'],       name:/esperia/i },
  { key:'banu',     rgb:[218,255,72], prefix:['BANU'],       name:/banu/i },
  { key:'aopoa',    rgb:[58,255,115], prefix:['XNAA','XIAN'], name:/aopoa/i },
  { key:'gatac',    rgb:[255,190,160], prefix:['GAMA'],       name:/gatac/i },
  { key:'kruger',   rgb:[56,255,209], prefix:['KRIG'],       name:/kruger/i },
  { key:'mirai',    rgb:[255,122,168], prefix:['MRAI'],       name:/mirai/i },
  { key:'greycat',  rgb:[206,214,220], prefix:['GRIN'],       name:/greycat/i },
  { key:'tumbril',  rgb:[230,196,138], prefix:['TMBL'],       name:/tumbril/i },
]

function tintFor(vehicle) {
  if (!vehicle) return GREEN
  const prefix = String(vehicle.class_name || '').split('_')[0].toUpperCase()
  return MAKERS.find(m => m.prefix.includes(prefix)) ||
    MAKERS.find(m => m.name.test(vehicle.manufacturer || '')) || GREEN
}

module.exports = { tintFor, MAKERS, GREEN }
