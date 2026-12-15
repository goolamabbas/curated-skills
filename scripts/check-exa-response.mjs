import assert from 'node:assert/strict';

function probability(value) {
  assert(Number.isFinite(value) && value >= 0 && value <= 1, 'Invalid probability');
}

// Validate the smoke fixtures' contract without assuming an answer or a confidence formula.
export function checkExaResponse(request, response) {
  assert.equal(response.costDollars?.total, 0.007, 'Unexpected Auto cost');
  assert(Array.isArray(response.results) && response.results.length <= request.numResults);
  for (const result of response.results) assert(result.url);
  if (request.outputSchema) {
    for (const field of request.outputSchema.required) {
      assert.equal(typeof response.output?.content?.[field], 'string', 'Missing extracted string');
    }
    assert(response.output.grounding && Object.keys(response.output.grounding).length);
  }
  for (const [key, question] of Object.entries(request.decisions.questions)) {
    const answer = response.decisions?.answers?.[key];
    assert(answer, 'Missing answer for ' + key);
    if (answer.type === 'refusal') continue;
    assert.equal(answer.type, question.type, 'Unexpected answer type for ' + key);
    if (answer.type === 'noul') {
      probability(answer.noul);
      continue;
    }
    const options = Object.keys(question.criteria);
    const p = answer.probabilities;
    assert.deepEqual(Object.keys(p).sort(), [...options].sort());
    Object.values(p).forEach(probability);
    // The displayed probabilities can be rounded independently.
    assert(Math.abs(Object.values(p).reduce((x, y) => x + y, 0) - 1) <= options.length * 0.005);
    probability(answer.confidence);
    if (answer.type === 'choice') {
      assert(options.includes(answer.choice));
    } else {
      assert.equal(answer.type, 'score');
      assert(Number.isFinite(answer.score) && answer.score >= 0 && answer.score <= options.length - 1);
      for (const option of options) assert.equal(answer.legend?.[option], question.criteria[option]);
    }
  }
}
