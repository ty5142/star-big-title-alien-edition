import '@material/web/button/filled-button.js'
import '@material/web/button/text-button.js'
import '@material/web/textfield/outlined-text-field.js'
import '@material/web/iconbutton/icon-button.js'
import '@material/web/labs/segmentedbutton/outlined-segmented-button.js'
import '@material/web/labs/segmentedbuttonset/outlined-segmented-button-set.js'
import '@material/web/dialog/dialog.js'
import '@material/web/switch/switch.js'
import '@material/web/slider/slider.js'
import { mdiGamepadVariantOutline, mdiKeyOutline, mdiEyeOutline, mdiEyeOffOutline, mdiFormatTitle, mdiTranslate, mdiVolumeHigh, mdiPlayCircleOutline, mdiArrowExpandAll } from '@mdi/js'
import { hueToRgb, DEFAULT_HUE } from '../colour.cjs'

const icons = {
  game:mdiGamepadVariantOutline, key:mdiKeyOutline, show:mdiEyeOutline,
  hide:mdiEyeOffOutline, title:mdiFormatTitle, language:mdiTranslate,
  sound:mdiVolumeHigh, play:mdiPlayCircleOutline, frame:mdiArrowExpandAll,
}
for (const svg of document.querySelectorAll('svg[data-icon]')) {
  const path = document.createElementNS(svg.namespaceURI,'path')
  path.setAttribute('d',icons[svg.dataset.icon])
  svg.setAttribute('viewBox','0 0 24 24')
  svg.setAttribute('aria-hidden','true')
  svg.append(path)
}

const strings = {
  en:{
    settings:'Settings', connection:'Game connection', titleLang:'Location titles', uiLang:'App language',
    modes:['English','Chinese','English + Chinese'], preview:'Title preview',
    sound:'Title sound', volume:'Volume', previewSound:'Preview sound',
    frame:'Readout frame', test:'Show on screen', size:'Size', horizontal:'Left – right', vertical:'Top – bottom',
    tint:'Match ship manufacturer colour', colour:'Colour', reset:'Reset', background:'Background',
    tray:'Closing this window keeps the app in the system tray.', about:'About',
    idle:'Disconnected', connecting:'Connecting', waiting:'Waiting for game', connected:'Connected',
    label:'Game Telemetry Passphrase', saved:'Saved passphrase', reuse:'Leave blank to reuse',
    connect:'Connect', disconnect:'Disconnect', cancel:'Cancel', forget:'Forget passphrase',
    reveal:'Show passphrase', mask:'Hide passphrase',
    hint:'Enable Game Telemetry in Star Citizen, then click the passphrase to copy it.',
    savedHint:'Connect with the saved passphrase or paste a new one to replace it.',
    activeHint:'Titles are on. Press Ctrl + Alt + F8 in game to replay the current location.',
    waitHint:'Start Star Citizen and enable Game Telemetry. Retrying automatically.',
    connectingHint:'Connecting to Star Citizen on this PC…',
    invalid:'Paste a valid passphrase from the game settings (up to 128 ASCII characters).',
    auth:'The game rejected the passphrase. Copy it again from the game settings.',
    unsupported:'This game version does not support the telemetry interface.',
    read:'Unable to read the saved passphrase. Paste it again.',
    save:'Connected, but the passphrase could not be saved on this PC.',
    forgetError:'Could not delete the saved passphrase. Check folder permissions.',
    settingsError:'Could not save this setting. Check folder permissions.',
    help:'In Star Citizen, open Options → Comms, FOIP, VR & Head Tracking. Set Local Services Access to Local Only and Game Telemetry to Yes. Click Game Telemetry Passphrase and paste it here. Titles appear when the game is in the foreground. Use windowed or borderless mode.',
    privacy:'The app reads local game telemetry to show titles. It keeps no flight history and uploads no data. After a successful connection, your passphrase is encrypted on this PC for automatic reconnection. Choose “Forget passphrase” to remove it. Language and sound settings stay on this PC.',
    credits:'Independent, unofficial tool. Neither endorsed nor supported by RSI or Cloud Imperium Games. Chinese location names come from TheWanderingCitizen/SCCL via 42KIT. Locations without a matching translation use the in-game name.',
    scope:'Original code and sound are MIT licensed. Community Chinese translations use CC BY-NC-SA 4.0. The SDK, game content and other third-party materials have separate terms.',
    contact:'Support and privacy', contactWhere:'Open an issue on this fork’s GitHub page', licenses:'Licenses and notices', done:'Done',
    fork:'Alien Edition is a community fork of Star Big Title by GrakePch (github.com/GrakePch/star-big-title). Please send questions about this edition to the fork, not the original author. Sound effects are short excerpts from Alien (1979) and the Interface 2037 fan video; all rights belong to their owners.',
  },
  zh:{
    settings:'设置', connection:'游戏连接', titleLang:'地点标题语言', uiLang:'界面语言',
    modes:['英文','中文','英文 + 中文副标题'], preview:'标题预览',
    sound:'标题音效', volume:'音量', previewSound:'试听音效',
    frame:'信息框', test:'在屏幕上显示', size:'大小', horizontal:'左 – 右', vertical:'上 – 下',
    tint:'按飞船制造商配色', colour:'颜色', reset:'重置', background:'背景',
    tray:'关闭窗口后，应用将在系统托盘中继续运行。', about:'关于',
    idle:'未连接', connecting:'连接中', waiting:'等待游戏', connected:'已连接',
    label:'游戏遥测口令', saved:'已保存口令', reuse:'留空使用已保存的口令',
    connect:'连接', disconnect:'断开连接', cancel:'取消', forget:'清除口令',
    reveal:'显示口令', mask:'隐藏口令',
    hint:'在游戏设置中开启 Game Telemetry，点击 Game Telemetry Passphrase 复制口令。',
    savedHint:'可直接使用已保存的口令连接，也可粘贴新口令进行替换。',
    activeHint:'标题已开启。在游戏中按 Ctrl + Alt + F8 可重播当前地点。',
    waitHint:'请启动游戏并开启 Game Telemetry，应用会自动重试。',
    connectingHint:'正在连接本机的 Star Citizen…',
    invalid:'请粘贴有效的游戏遥测口令，最多 128 个 ASCII 字符。',
    auth:'游戏拒绝了此口令，请回到游戏设置重新复制。',
    unsupported:'当前游戏版本不支持此遥测接口。',
    read:'无法读取已保存的口令，请重新粘贴。',
    save:'已连接，但口令未能加密保存到本机。',
    forgetError:'无法清除已保存的口令，请检查文件夹权限。',
    settingsError:'无法保存设置，请检查文件夹权限。',
    help:'打开游戏设置 → Comms, FOIP, VR & Head Tracking，将 Local Services Access 设为 Local Only，Game Telemetry 设为 Yes。点击 Game Telemetry Passphrase 后在此粘贴。游戏处于前台时才会显示标题，建议使用窗口或无边框模式。',
    privacy:'应用只在本机读取游戏遥测，用于显示地点标题。不保存飞行记录，不上传数据。连接成功后，口令会加密保存在本机，下次启动自动重连。可通过“清除口令”删除。语言和音效设置保留在本机。',
    credits:'独立非官方工具，未获 RSI 或 Cloud Imperium Games 背书或支持。中文地名来自星际公民汉化组的 TheWanderingCitizen/SCCL 仓库，经 42KIT 获取。未匹配时显示游戏原名。',
    scope:'原创代码和音效采用 MIT 许可。社区中文译文采用 CC BY-NC-SA 4.0 许可。SDK、游戏内容及其他第三方材料适用各自条款。',
    contact:'技术支持与隐私咨询', contactWhere:'请在本分支的 GitHub 页面提交 Issue', licenses:'许可与声明', done:'完成',
    fork:'Alien Edition 是 GrakePch 的 Star Big Title（github.com/GrakePch/star-big-title）的社区分支。关于本版本的问题请反馈至本分支，而非原作者。音效为《异形》（1979）及 Interface 2037 粉丝视频的简短片段，版权归各自所有者。',
  },
}
const $ = id => document.getElementById(id)
const api = window.settings
let current
const FRAME = ['scale','x','y','bg']
const MINI = ['> LOCATION FIX ACQUIRED', '  SYS: STANTON  BODY: HURSTON  SAT: ARIAL', '  SITE: HDMS-BEZDEK',
  '  JURISDICTION: HURSTON DYNAMICS', '  GRAV 0.32G  TEMP -41C  RAD NOMINAL',
  '> MINING OUTPOST. LOW ATMOSPHERE. EVA SUIT ADVISED.']
$('mini').querySelector('pre').textContent = MINI.join('\n')
// The same size and placement rules as the overlay, on a small screen.
function drawMini() {
  const box = $('sample'), mini = $('mini')
  const scale = $('scale').value / 100
  mini.style.fontSize = box.clientHeight * .033 * scale + 'px'
  mini.style.left = Math.max(0, box.clientWidth - mini.offsetWidth) * $('x').value / 100 + 'px'
  mini.style.top = Math.max(0, box.clientHeight - mini.offsetHeight) * $('y').value / 100 + 'px'
  $('scaleOut').value = $('scale').value + '%'
  $('xOut').value = $('x').value + '%'
  $('bgOut').value = $('bg').value + '%'
  mini.style.setProperty('--bg', $('bg').value / 100)
  const rgb = hueToRgb($('hue').value).join(',')
  // The preview's sample is on foot, so with matching on it shows green.
  mini.style.setProperty('--mini-rgb', $('tint').selected ? hueToRgb(DEFAULT_HUE).join(',') : rgb)
  $('hue').style.setProperty('--pick', `rgb(${rgb})`)
  $('swatch').style.setProperty('--pick', `rgb(${rgb})`)
  $('yOut').value = $('y').value + '%'
}
new ResizeObserver(() => { if (current) drawMini() }).observe($('sample'))
function updateLevel() {
  const volume = $('volume').value
  $('level').value = volume + '%'
  $('previewSound').disabled = !current.sound || !volume
}
function render(state) {
  const syncVolume = current?.volume !== state.volume || state.error === 'settings'
  const syncFrame = !current || [...FRAME,'hue'].some(k => current[k] !== state[k]) || state.error === 'settings'
  current = state
  const { mode, ui, phase, error, saved } = state
  const t = strings[ui]
  document.documentElement.lang = ui === 'zh' ? 'zh-CN' : 'en'
  document.querySelectorAll('[data-text]').forEach(el => { el.textContent = t[el.dataset.text] })
  $('status').dataset.phase = phase
  $('status').textContent = t[phase]
  $('version').textContent = 'v'+state.version
  const idle = phase === 'idle'
  $('secret').label = saved ? t.saved : t.label
  $('secret').placeholder = idle && saved ? t.reuse : ''
  $('secret').disabled = !idle
  $('eye').hidden = !idle
  $('eye').ariaLabel = $('eye').selected ? t.mask : t.reveal
  $('forget').hidden = !saved
  $('forget').textContent = t.forget
  $('action').textContent = idle ? t.connect : phase === 'connected' ? t.disconnect : t.cancel
  $('action').classList.toggle('secondary', !idle)
  const reason = ['settings','forget'].includes(error) ? error+'Error' : error
  $('hint').classList.toggle('warning',!!error)
  $('hint').textContent = t[reason] || (idle ? saved ? t.savedHint : t.hint :
    phase === 'waiting' ? t.waitHint : phase === 'connected' ? t.activeHint : t.connectingHint)
  for (const [key,label] of [['ui',t.uiLang],['mode',t.titleLang]]) {
    $(key).ariaLabel = label
    Array.from($(key).children).forEach((button,i) => {
      if (key === 'mode') button.label = t.modes[i]
      button.selected = button.dataset.value === state[key]
    })
  }
  $('sample').ariaLabel = t.preview
  $('sound').ariaLabel = t.sound
  $('sound').selected = state.sound
  $('tint').ariaLabel = t.tint
  $('tint').selected = state.tint
  // The colour bar only applies with manufacturer matching off.
  $('hue').disabled = $('resetHue').disabled = state.tint
  $('frameSection').querySelector('.colour').classList.toggle('off', state.tint)
  $('volume').ariaLabel = t.volume
  $('volume').disabled = !state.sound
  if (syncVolume) $('volume').value = state.volume
  $('previewSound').ariaLabel = $('previewSound').title = t.previewSound
  updateLevel()
  if (syncFrame) for (const key of [...FRAME,'hue']) $(key).value = state[key]
  $('hue').ariaLabel = t.colour
  for (const key of FRAME) $(key).ariaLabel = t[{ scale:'size', x:'horizontal', y:'vertical', bg:'background' }[key]]
  drawMini()
  document.querySelector('main').hidden = false
}
$('sound').addEventListener('change', () => api.change('sound',$('sound').selected))
$('tint').addEventListener('change', () => { api.change('tint',$('tint').selected); drawMini() })
// Let an active preview follow the drag, then persist once on commit.
$('volume').addEventListener('input',() => {
  updateLevel()
  api.adjustVolume($('volume').value)
})
$('volume').addEventListener('change', () => api.change('volume',$('volume').value))
$('previewSound').onclick = () => api.previewSound()
for (const key of FRAME) {
  $(key).addEventListener('input', () => { drawMini(); api.adjustFrame(key, $(key).value) })
  $(key).addEventListener('change', () => api.change(key, $(key).value))
}
$('testReadout').onclick = () => api.testReadout()
$('hue').addEventListener('input', () => { drawMini(); api.adjustColour(Number($('hue').value)) })
$('hue').addEventListener('change', () => api.change('hue', Number($('hue').value)))
$('resetHue').onclick = () => {
  $('hue').value = DEFAULT_HUE
  drawMini()
  api.adjustColour(DEFAULT_HUE)
  api.change('hue', DEFAULT_HUE)
}
for (const id of ['mode','ui']) {
  $(id).addEventListener('segmented-button-set-selection',e => {
    if (e.detail.selected) api.change(id,e.detail.button.dataset.value)
  })
}
function mask() {
  $('eye').selected = false
  $('secret').type = 'password'
  $('eye').ariaLabel = strings[current.ui].reveal
}
$('eye').addEventListener('change', () => {
  const visible = $('eye').selected
  $('secret').type = visible ? 'text' : 'password'
  $('eye').ariaLabel = strings[current.ui][visible ? 'mask' : 'reveal']
})
window.addEventListener('blur', () => { if (current) mask() })
$('action').onclick = () => {
  if (current.phase !== 'idle') return api.disconnect()
  const secret = $('secret').value.trim()
  if (!secret && !current.saved) {
    $('secret').focus()
    $('hint').classList.add('warning')
    $('hint').textContent = strings[current.ui].invalid
    return
  }
  mask()
  $('secret').value = ''
  api.connect(secret)
}
$('secret').onkeydown = e => {
  if (e.key === 'Enter' && !e.isComposing && e.composedPath()[0].tagName === 'INPUT') $('action').click()
}
$('forget').onclick = () => { mask(); $('secret').value = ''; api.forget() }
$('about').onclick = () => $('info').show()
$('licenses').onclick = async () => {
  if (!$('notice').textContent) $('notice').textContent = await api.licenses()
  $('notice').hidden = !$('notice').hidden
}
$('done').onclick = () => $('info').close()
api.listen(render)
render(await api.state())
