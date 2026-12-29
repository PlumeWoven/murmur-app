// The page as plain text: it stays where the reader is, nothing is marked, and a held word can be heard from there.
await until(() => window.murmur?.app, 'start')
//step a held word is where it starts
await ready('harbour-1.epub'); (await import('/js/app.js')).read(M.app.books[0].id); await until(() => P.playing && !P.preparing && P.position > 800, 'sound', 25000); P.pause(); await sleep(200)
window.R = (await import('/js/page.js')).reader; window.ev = (t, x, y, target) => { const e = new Event(t, { bubbles: true, cancelable: true }), T = { clientX: x, clientY: y }; e.touches = t === 'touchend' ? [] : [T]; e.changedTouches = [T]; target.dispatchEvent(e) }
window.hold = async (p, word) => { const i = p.textContent.indexOf(word), n = new Range(); put(n, p, i, i + 2); const a = n.getBoundingClientRect(); ev('touchstart', a.left + 3, a.top + 8, p); await sleep(420); ev('touchend', a.left + 3, a.top + 8, p); check(R.picked?.text === word, 'chosen: ' + R.picked?.text) }
window.said = () => { const [c, ms] = P.live(), w = P.wordsOf(c); let k = 0; for (let j = 0; j < w.length; j += 4) if (w[j + 2] <= ms + 60) k = j; return P.chunks[c].t.slice(w[k], w[k + 1]) }
await hold([...document.querySelectorAll('.para p')][4], 'light'); M.app.message = null; M.draw();
//shot listen
await tap('Listen'); await until(() => P.playing && !P.preparing, 'sound'); const w = said(); check(/^(light|on)/.test(w), 'starts at the word: ' + w); check(!R.picked, 'let go'); check(R.following, 'and follows'); P.pause(); return w
//step only a page to read
await tap('Text settings'); await tap('Follow the voice'); check(M.prefs.readAlong === false, 'off'); await sleep(700); check(!text().includes('Highlight'), 'no choice of marks')
//shot switch
await back(); await sleep(300); check(!all('.bands i').length && !all('.para .spoken, .para .soft').length, 'nothing marked: ' + all('.bands i, .para .spoken, .para .soft').map(e => e.className + ':' + e.textContent.slice(0, 20) + ':' + getComputedStyle(e).cssText.length)); check(all('.para p').every(p => getComputedStyle(p).opacity === '1'), 'one strength'); const el = document.querySelector('.scroll'); el.scrollTop += 300; await sleep(100); const at = el.scrollTop; P.play(); await until(() => P.playing && !P.preparing, 'sound'); const c = P.chunk; await sleep(3500); near(el.scrollTop, at, 1, 'it stays'); check(!find('Back to current'), 'no way back needed'); const was = P.chunk; const p = all('.para p').find(p => { const r = p.getBoundingClientRect(); return r.top > 200 && r.top < 500 }), r = p.getBoundingClientRect(); ev('touchstart', r.left + 40, r.top + 10, p); ev('touchend', r.left + 40, r.top + 10, p); await sleep(200); check(Math.abs(P.chunk - was) < 2 && !P.left, 'a tap does nothing')
//shot plain
P.jump(P.chunks.length - 1); await sleep(900); const q = document.querySelector('.para.now').getBoundingClientRect(); check(q.bottom > 0 && q.top < innerHeight, 'unless the voice is sent out of sight'); P.pause()
//step and back
await tap('Text settings'); await tap('Follow the voice'); await back(); await sleep(500); check(M.prefs.readAlong && document.querySelector('.bands .word') && R.following, 'follows again'); await back(); await tap('Settings'); await see('Version 1.1')
