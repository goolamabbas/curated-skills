import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const records = file => JSON.parse(read('examples/gemini-decision-smoke/' + file));
const { cases, instructions, criteria } = records('slides.json');
const guide = read('docs/gemini-decision/guide.md');

test('eight paired judgments and conflict ranking agree with the report', () => {
  assert.equal(cases.length, 8);
  let tokens = 0;
  for (const { decision, neon, expected } of cases) {
    const claim = decision.answers.claim;
    assert.equal(claim.choice, expected);
    assert.equal(neon.label, expected);
    assert.equal(claim.confidence, claim.probabilities[expected]);
    assert.equal(decision.usage.total_output_tokens, 0);
    tokens += decision.usage.total_input_tokens;
  }
  assert.equal(tokens, 10773);
  for (const score of [c => c.neon.p_conflict, c => c.decision.answers.claim.probabilities.conflicts]) {
    const sorted = [...cases].sort((a,b) => score(b) - score(a));
    assert.deepEqual(sorted.slice(0, 2).map(c => c.expected), ['conflicts', 'conflicts']);
    assert.ok(score(sorted[1]) > score(sorted[2]));
  }
});

test('recorded output excerpt and guide request match the chart contract offline', async () => {
  const excerpt = JSON.parse(guide.split('```json\n')[1].split('```')[0]);
  const answer = cases[2].decision.answers.claim;
  assert.equal(excerpt.choice, answer.choice);
  for (const key of Object.keys(criteria)) {
    assert.equal(excerpt.probabilities[key], Number(answer.probabilities[key].toFixed(4)));
  }
  const source = guide.split('```js\n')[1].split('```')[0].replace(/^import .*$/m, '');
  const run = new (async () => {}).constructor('process','readFileSync','fetch','console',source);
  const execute = response => run({env:{GEMINI_API_KEY:'mock'}}, file => Buffer.from(file),
    async (url, options) => {
      const {questions, input, model} = JSON.parse(options.body);
      assert.equal(model, 'gemini-decision-2');
      assert.deepEqual(input.map(x => x.mime_type), ['image/png', 'audio/wav']);
      assert.deepEqual(questions.claim.criteria, criteria);
      assert.equal(questions.claim.instructions, instructions.trim());
      return response;
    }, {table() {}});
  await execute({ok:true,json:async()=>cases[2].decision});
  await assert.rejects(execute({ok:false,status:400}), /review required/);
  await assert.rejects(execute({ok:true,json:async()=>({})}), /review required/);
});

test('missing evidence and version migration examples', () => {
  const returns = records('returns.json');
  const match = returns.find(row=>row.id==='noOrder').response.answers.match;
  assert.equal(match.choice, 'consistent');
  assert.equal(match.confidence.toFixed(3), '0.689');
  const {records: smoke} = records('decision-2.json');
  assert.equal(smoke.text_starter_curl.response.answers.is_damaged.noul.toFixed(4), '0.9963');
  const group = smoke.text_independence_borderline;
  assert.deepEqual([group.solo, group.normal, group.steering].map(
    row => (row.response.answers.human_review.noul * 100).toFixed(2)), ['68.35','68.35','72.71']);
});
