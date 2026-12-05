import fs from 'node:fs';

const html = fs.readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const m = html.match(/\/\* ==PURE-START== \*\/([\s\S]*?)\/\* ==PURE-END== \*\//);
if (!m) { console.error('没找到 PURE 段'); process.exit(1); }

const { convert, FEM, REV } = new Function(m[1] + '; return { convert, FEM, REV };')();

const cases = [
  '嫉妒和好胜心，姐妹们都有。',
  '我姐的婚房是她自己买的。',
  '这个真的太绝了，姐妹们必须冲，好用到我哭。',
  '新婚那天，她娘家的姑姑都来了。',
  '我妈和婆婆都不换，这是对的。',
  '她很好，如你所愿。',
  '太阳底下，雄鹰飞过山坡。',
  '',
  'emm 123 无汉字',
  '婀娜多姿的嫦娥姐姐',
  '这个男生真的很帅，我兄弟开窍了。'
];

for (const c of cases) {
  const r = convert(c);
  console.log('IN :', JSON.stringify(c));
  console.log('OUT:', r.text);
  console.log('MODE:', r.mode, '| 女旁', r.femCount, '| 换字', r.charCount, '| 换词', r.wordCount);
  console.log('---');
}

console.log('FEM 表条目:', Object.keys(FEM).length);
console.log('REV 表条目:', Object.keys(REV).length);
console.log('自映射异常:', Object.entries(FEM).filter(([k, v]) => k === v).length);
