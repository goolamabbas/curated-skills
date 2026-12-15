import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkExaResponse } from './check-exa-response.mjs';

const { records } = JSON.parse(readFileSync(new URL('../examples/exa-decision-smoke/smoke-results.json', import.meta.url)));
const dual = records.check1_dual_decisions_and_output_schema;
const thin = records.check2_thin_coverage_uncertainty;
test('both dated REST records pass, including a rounded choice tie', () => {
  for (const { request, response } of [dual, thin]) checkExaResponse(request, response);
});
test('numeric uncertainty, separate confidence and explicit refusal are valid responses', () => {
  const response = structuredClone(dual.response);
  const answers = response.decisions.answers;
  answers.is_open_source.noul = 0.5;
  answers.status = { type: 'refusal' };
  answers.evidence_sufficiency.confidence = 0.12;
  checkExaResponse(dual.request, response);
});
test('reject missing or invalid observations before saving', () => {
  for (const mutate of [
    r => delete r.decisions.answers.status,
    r => r.decisions.answers.status.type = 'unknown',
    r => r.decisions.answers.is_open_source.noul = null,
    r => r.decisions.answers.is_open_source.noul = 1.1,
    r => r.decisions.answers.developer_fit.score = 4,
    r => delete r.decisions.answers.developer_fit.probabilities['0'],
    r => delete r.output.content.company_name,
    r => delete r.output.grounding,
    r => delete r.costDollars,
    r => r.costDollars.total = 0.008,
  ]) {
    const response = structuredClone(dual.response);
    mutate(response);
    assert.throws(() => checkExaResponse(dual.request, response));
  }
});

test('developer reference request and dated excerpt agree with the recorded Supabase call', () => {
  const reference = readFileSync(new URL('../examples/exa-decision-smoke/supabase.md', import.meta.url), 'utf8');
  const request = JSON.parse(reference.match(/-d '([\s\S]+?)'\n/)[1]);
  assert.deepEqual(request, dual.request);
  const excerpts = [...reference.matchAll(/```json\n([\s\S]+?)\n```/g)].map(m => JSON.parse(m[1]));
  const excerpt = excerpts.find(x => x.decisions);
  assert.deepEqual(excerpt.output.content, dual.response.output.content);
  assert.deepEqual(excerpt.costDollars, dual.response.costDollars);
  const answers = structuredClone(dual.response.decisions.answers);
  for (const answer of Object.values(answers)) delete answer.legend;
  assert.deepEqual(excerpt.decisions.answers, answers);
});
