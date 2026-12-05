import fs from 'node:fs';

const html = fs.readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const m = html.match(/\/\* ==PURE-START== \*\/([\s\S]*?)\/\* ==PURE-END== \*\//);
if (!m) { console.error('没找到 PURE 段'); process.exit(1); }

const { convert, FEM, REV } = new Function(m[1] + '; return { convert, FEM, REV };')();

const cases = [
  '我嫉妒她的婚房，姐妹们都说她嫁得好。',
  '婆婆说我太娇气，可是我妈也是这么教我的。',
  '这个真的太绝了，姐妹们必须冲，好用到我哭。',
  '女孩子的底气从来不是别人给的，是你自己挣来的。',
  '她很好，如你所愿。',
  '老公说今年公司效益不错。',
  '太阳底下，雄鹰飞过山坡。',
  '我努力赚钱养家。',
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
