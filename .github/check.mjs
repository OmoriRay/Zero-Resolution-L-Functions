import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

function read(root, file) {
  const source = readFileSync(resolve(root, file), 'latin1');
  assert.doesNotMatch(source, /[^\x00-\x7f]/, file + ' contains non-ASCII bytes');
  return source.replaceAll('\r\n', '\n');
}

function checkPaper(source, file, standalone) {
  const tex = source.replace(/(?<!\\)%.*/g, '');
  const matches = pattern => Array.from(tex.matchAll(pattern), m => m[1]);
  const labels = matches(/\\label\{([^}]+)\}/g);
  const refs = matches(/\\(?:eqref|ref)\{([^}]+)\}/g);
  const keys = matches(/\\bibitem(?:\[[^\]]*\])?\{([^}]+)\}/g);
  const cites = matches(/\\cite(?:\[[^\]]*\])?\{([^}]+)\}/g)
    .flatMap(group => group.split(',').map(key => key.trim()));
  assert.equal(new Set(labels).size, labels.length, 'duplicate labels');
  assert.equal(new Set(keys).size, keys.length, 'duplicate bibliography keys');
  assert.deepEqual(refs.filter(key => !labels.includes(key)), []);
  assert.deepEqual(cites.filter(key => !keys.includes(key)), []);
  const lower = keys.map(key => key.toLowerCase());
  assert.deepEqual(lower, [...lower].sort());
  for (const body of matches(/\\begin\{equation\}([\s\S]*?)\\end\{equation\}/g))
    assert.doesNotMatch(body, /\\tag\b/);
  const stack = [];
  for (const [, token, name] of tex.matchAll(/\\(begin|end)\{([^}]+)\}/g)) {
    if (token === 'begin') stack.push(name);
    else assert.equal(stack.pop(), name, file);
  }
  assert.deepEqual(stack, []);
  if (standalone) {
    const context = /\\begin\{remark\}\[Companion construction\][\s\S]*?\\end\{remark\}/;
    const entry = /\\bibitem\[OGO\]\{OGO\}[\s\S]*?(?=\\bibitem)/;
    assert.match(tex, context);
    assert.match(tex, entry);
    assert.doesNotMatch(tex, /\bRH\b/);
    assert.doesNotMatch(tex.replace(context, '').replace(entry, ''),
      /\b(?:SIT|OGO)\b|synthetic\s+(?:arithmetic\s+)?intersection/i);
    assert.deepEqual(keys.filter(key => !cites.includes(key)), []);
    assert.equal(matches(/\\section\{([^}]+)\}/g).length, 5);
    assert.deepEqual(matches(/\\begin\{theorem\}\[[^\]]+\]\\label\{([^}]+)\}/g).slice(0, 3),
      ['thm:main', 'thm:abstract', 'thm:obs']);
  }
  console.log(file, { labels: labels.length, refs: refs.length, cites: cites.length, keys: keys.length });
}

function checkEditions(root, standalone) {
  const paths = ['paper/main.tex', 'paper/tlms-submission.tex'];
  const sources = paths.map(path => read(root, path));
  sources.forEach((s, i) => checkPaper(s, paths[i], standalone));
  const header = /^(.*?pdfauthor=)\{([^\n]+)\}(\}\n.*?)(\\author\{OpenAI\}\n\\author\{Gemini\}\n\\author\{omoriray\}\n)(\\date.*)$/s;
  const parts = sources[0].match(header);
  assert.equal(parts[2], 'OpenAI, Gemini, and omoriray');
  assert.ok(parts[3].split('\n').length > 7);
  const byline = sources[1].match(/^(?:% [^\n]+\n)*\\author\{\[Human Author\(s\)\]\}\n(?:% [^\n]+\n)*(?=\\date)/m);
  const expected = parts[1] + '{[Human Author(s)]}' + parts[3] + byline[0] + parts[5];
  assert.ok(expected === sources[1], 'changes outside the two author blocks');
  console.log(root, 'PASS (ASCII, references, bibliography, tags, environments, two header hunks)');
}

for (const path of ['README.md', '.github/workflows/ci.yml', '.gitignore', '.github/check.mjs'])
  read('.', path);
assert.match(JSON.parse(read('.', '.zenodo.json')).version, /^\d+\.\d+\.\d+$/);
checkEditions('.', true);
if (process.argv[2]) checkEditions(process.argv[2], false);
