import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const records = file => JSON.parse(read('examples/gemini-decision-smoke/' + file));
const { cases, instructions, criteria } = records('slides-direct.json');
const guide = read('docs/gemini-decision/guide.md');

const configs = ['decision', 'high', 'low'];

test('paired runs match all labels, media counts and the two conflicts in each round', () => {
  assert.equal(cases.length, 8);
  const sequence = [];
  for (const { rounds, expected } of cases) {
    assert.equal(rounds.length, 3);
    for (const key of configs) {
      assert.equal(new Set(rounds.map(r => r[key].sequence % 3)).size, 3);
    }
    for (const round of rounds) {
      const { answer, usage } = round.decision;
      assert.equal(answer.choice, expected);
      assert.equal(answer.confidence, answer.probabilities[expected]);
      assert.equal(usage.total_output_tokens, 0);
      for (const key of configs) sequence.push(round[key].sequence);
      for (const { answer: generated, usage: tokens, ms } of [round.high, round.low]) {
        assert.equal(generated.label, expected);
        assert.equal(tokens.cachedContentTokenCount ?? 0, 0);
        assert.equal(tokens.totalTokenCount, tokens.promptTokenCount + tokens.candidatesTokenCount + tokens.thoughtsTokenCount);
        for (const type of ['image', 'audio']) {
          assert.equal(usage.input_tokens_by_modality.find(m => m.modality === type).tokens,
            tokens.promptTokensDetails.find(m => m.modality === type.toUpperCase()).tokenCount);
        }
        assert.ok(round.decision.ms < ms);
      }
    }
  }
  assert.deepEqual(sequence.sort((a,b) => a-b), Array.from({ length:72 }, (_,i) => i+1));
  for (const n of [0,1,2]) {
    for (const key of configs) {
      const score = c => {
        const a = c.rounds[n][key].answer;
        return key === 'decision' ? a.probabilities.conflicts : a.p_conflict;
      };
      const sorted = [...cases].sort((a,b) => score(b) - score(a));
      assert.deepEqual(sorted.slice(0,2).map(c => c.expected), ['conflicts','conflicts']);
      assert.ok(score(sorted[1]) > score(sorted[2]));
    }
  }
});

test('guide costs and latency come from the complete direct API sample', () => {
  const costs = {};
  for (const key of configs) {
    const calls = cases.flatMap(c => c.rounds.map(r => r[key]));
    const times = calls.map(c => c.ms).sort((a,b) => a-b);
    const median = (times[11] + times[12]) / 2000;
    costs[key] = calls.reduce((sum, { usage: u }) => sum + (key === 'decision'
      ? u.total_input_tokens * 0.1
      : u.promptTokenCount * 3 + (u.thoughtsTokenCount + u.candidatesTokenCount) * 15), 0) / 1e6;
    const name = {decision:'Decision 2',high:'Gemini 4 Neon High',low:'Gemini 4 Neon Low'}[key];
    assert.ok(guide.includes(`| ${name} | ${median.toFixed(2)} s | $${(costs[key]/3).toFixed(5)} |`));
    assert.ok(guide.includes(`${(times[0]/1000).toFixed(2)} to ${(times.at(-1)/1000).toFixed(2)}`));
  }
  assert.ok(guide.includes(`${(costs.high/costs.decision).toFixed(1)} times`));
});

test('recorded output excerpt and guide request match the chart contract offline', async () => {
  const excerpt = JSON.parse(guide.split('```json\n')[1].split('```')[0]);
  const answer = cases[2].rounds[0].decision.answer;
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
  await execute({ok:true,json:async()=>({answers:{claim:answer}})});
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
