'use strict';
// 單機設定頁防回歸：開始鍵列必須在捲動區外（不疊在選項上），且按鈕文字帶目前難度。
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const pub = path.resolve(__dirname, '../public');
const html = fs.readFileSync(path.join(pub, 'index.html'), 'utf8');
const sec = html.slice(html.indexOf('id="screen-setup"'), html.indexOf('</section>', html.indexOf('id="screen-setup"')));
const scrollEnd = sec.indexOf('</div></div>');
assert.ok(scrollEnd > 0 && sec.indexOf('class="actions"') > scrollEnd, '開始鍵列應位於 .scroll 之外');
const css = fs.readFileSync(path.join(pub, 'css/style.css'), 'utf8');
assert.ok(!/#screen-setup \.actions \{[^}]*position: sticky/.test(css), '開始鍵列不可再用 sticky 疊在選項上');
assert.ok(!/#screen-setup \.actions \{[^}]*linear-gradient/.test(css), '開始鍵列底色不可半透明');
const app = fs.readFileSync(path.join(pub, 'js/app.js'), 'utf8');
assert.ok(/T\('setup\.startAi'\) \+ '・' \+ T\('level\.' \+ setupLevel/.test(app), '開始鍵應顯示目前難度');
assert.ok(app.includes('revealAboveBar'), '選取後應捲到開始列上方');
console.log('setup-layout ok');
