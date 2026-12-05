import fs from 'node:fs';

const html = fs.readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const m = html.match(/\/\* ==PURE-START== \*\/([\s\S]*?)\/\* ==PURE-END== \*\//);
if (!m) { console.error('没找到 PURE 段'); process.exit(1); }

const { convert, FEM, REV } = new Function(m[1] + '; return { convert, FEM, REV };')();

const cases = [
  '姐妹们，这个真的好用，我妈用了都说好，女孩子就该对自己好一点。',
  '姐妹们谁懂啊，男生根本不懂女生想要什么，还是女生最懂女生。',
  '这个男的生得挺帅，我兄弟说他开窍了。',
  '公开课结束后，公鸡叫了三声，公园里一片安静。',
  '她很好，如你所愿。',
  '我努力赚钱养家。',
  '老公说今年公司效益不错。',
  '太阳底下，雄鹰飞过山坡。',
  '',
  '   ',
  'emm 123 无汉字',
  '婀娜多姿的嫦娥姐姐'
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

// 一致性检查：FEM 的 value 都不应等于 key（避免死循环式替换）
const bad = Object.entries(FEM).filter(([k, v]) => k === v);
console.log('自映射异常:', bad.length);
