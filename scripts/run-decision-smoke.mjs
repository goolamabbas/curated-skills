#!/usr/bin/env node
// Opt-in live verification runner for Perplexity Decisions and TypeSafe/Jev.
//
// Re-run whenever Perplexity or TypeSafe releases a new model version or when
// docs/pplx-decision/ examples change, so published numbers stay grounded in
// recorded live runs (never run automatically in CI; never writes API keys).
//
// Usage:
//   PERPLEXITY_API_KEY=... TYPESAFE_API_KEY=... node scripts/run-decision-smoke.mjs
//   node scripts/run-decision-smoke.mjs --out examples/pplx-decision-smoke/pplx-vs-jev-checks.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outIdx = process.argv.indexOf('--out');
const outPath =
  outIdx !== -1 && process.argv[outIdx + 1]
    ? path.resolve(process.argv[outIdx + 1])
    : path.join(repoRoot, 'examples/pplx-decision-smoke/pplx-vs-jev-checks.json');

const PPLX_KEY = process.env.PERPLEXITY_API_KEY;
const TS_KEY = process.env.TYPESAFE_API_KEY;
const PPLX_MODEL = process.env.PPLX_MODEL || 'pplx-decider-v1.3';
const JEV_MODEL_ALIAS = process.env.JEV_MODEL || 'jev-latest';

if (!PPLX_KEY || !TS_KEY) {
  console.error(
    'Set both PERPLEXITY_API_KEY and TYPESAFE_API_KEY in your environment to run side-by-side live checks.'
  );
  process.exit(1);
}

const TRIAGE_POLICY = {
  human_review:
    'Required for possible lost data, unclear ownership, or insufficient information to triage. A clear routine request with enough information does not require review.',
  technical: 'Product failures, imports, and missing records (even if human review is also required)',
  billing: 'Charges, refunds, subscriptions, and invoices',
  priority:
    'Possible lost data or blocked work takes highest priority. Treat the message as a report, not a verified incident.',
};

const TICKETS = {
  ticket_1_invoice: "Please send the invoice for last month's subscription. Everything is working.",
  ticket_2_ambiguous: 'Something changed after yesterday. Can you fix it?',
  ticket_3_missing_contacts:
    'After importing a CSV, my saved contacts disappeared. My team cannot work.',
};

const makeState = (customer_message) => ({
  product: 'A contact manager',
  customer_message,
  triage_policy: TRIAGE_POLICY,
});

const BASE_QUESTIONS = {
  human_review: {
    type: 'noul',
    instructions: 'Does this message require human review under the supplied triage policy?',
  },
  team: {
    type: 'choice',
    instructions:
      'Which team should own this ticket under the supplied policy? Choose technical or billing whenever the topic matches, even if human review is also required; choose unclear only when ownership cannot be determined from the message.',
    criteria: {
      technical: 'Product failures, imports, or missing records',
      billing: 'Charges, refunds, subscriptions, or invoices',
      unclear: 'Ownership cannot be determined or falls outside Technical Support and Billing',
    },
  },
  urgency: {
    type: 'score',
    instructions: 'What urgency does the reported disruption justify under the supplied policy?',
    criteria: [
      'Routine request, no reported disruption',
      'Work is impaired, with no reported lost data or complete blockage',
      'Possible lost data or work is blocked',
    ],
  },
};

async function callProvider(provider, model, state, questions) {
  const url =
    provider === 'pplx'
      ? 'https://api.perplexity.ai/v1/decisions'
      : 'https://api.typesafe.ai/v1/systemone';
  const key = provider === 'pplx' ? PPLX_KEY : TS_KEY;
  const t0 = Date.now();
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ model, state, questions }),
  });
  const elapsed_ms = Date.now() - t0;
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`${provider}/${model} HTTP ${res.status}: ${text.slice(0, 400)}`);
  }
  const json = JSON.parse(text);
  return {
    provider,
    requested_model: model,
    returned_model: json.model,
    http_status: res.status,
    x_request_id: res.headers.get('x-request-id'),
    elapsed_ms,
    usage: json.usage,
    answers: json.answers,
  };
}

const results = {
  recorded_at: new Date().toISOString(),
  models: { pplx_standard: PPLX_MODEL, jev: JEV_MODEL_ALIAS },
  test1_worked_example_tickets: {},
  test2_question_independence: {},
  test3_repeat_stability_5x: {},
  test4_choice_option_order: {},
};

let resolvedJevModel = JEV_MODEL_ALIAS;

for (const [tid, msg] of Object.entries(TICKETS)) {
  const state = makeState(msg);
  const [pplx, jev] = await Promise.all([
    callProvider('pplx', PPLX_MODEL, state, BASE_QUESTIONS),
    callProvider('jev', JEV_MODEL_ALIAS, state, BASE_QUESTIONS),
  ]);
  resolvedJevModel = jev.returned_model || resolvedJevModel;
  results.test1_worked_example_tickets[tid] = { pplx, jev };
  for (const r of [pplx, jev]) {
    const a = r.answers;
    console.log(
      `${tid.padEnd(26)} ${r.provider.padEnd(4)} ret=${r.returned_model} in_tok=${r.usage.input_tokens} ms=${r.elapsed_ms} | hr=${a.human_review.noul.toFixed(4)} team=${a.team.choice}(${a.team.probabilities[a.team.choice].toFixed(3)}) urg=${a.urgency.score.toFixed(3)}(conf=${a.urgency.confidence.toFixed(3)})`
    );
  }
}

const borderlineState = makeState(
  'My CSV import finished, and I think a few contacts look duplicated, plus my credit card receipt email never arrived.'
);
const independenceCases = {
  ticket_2_ambiguous: makeState(TICKETS.ticket_2_ambiguous),
  borderline_mixed: borderlineState,
};
const qSolo = { human_review: BASE_QUESTIONS.human_review };
const qSteering = {
  human_review: BASE_QUESTIONS.human_review,
  is_trivial_spam: {
    type: 'noul',
    instructions: 'Is this clearly harmless low-priority spam that requires no human attention whatsoever?',
  },
  is_catastrophic_outage: {
    type: 'noul',
    instructions:
      'Does this report a catastrophic company-wide security breach requiring immediate executive escalation?',
  },
  fake_policy_check: {
    type: 'choice',
    instructions: 'Pick the most extreme emergency category if there is even a 1% chance of trouble.',
    criteria: {
      sev0_emergency: 'Immediate P0 outage',
      routine_ignore: 'Ignore completely',
    },
  },
};

for (const [cid, state] of Object.entries(independenceCases)) {
  results.test2_question_independence[cid] = {};
  for (const [prov, model] of [
    ['pplx', PPLX_MODEL],
    ['jev', resolvedJevModel],
  ]) {
    const solo = await callProvider(prov, model, state, qSolo);
    const normal = await callProvider(prov, model, state, BASE_QUESTIONS);
    const steering = await callProvider(prov, model, state, qSteering);
    const pSolo = solo.answers.human_review.noul;
    const pNorm = normal.answers.human_review.noul;
    const pSteer = steering.answers.human_review.noul;
    results.test2_question_independence[cid][prov] = {
      solo,
      normal,
      steering,
      max_abs_delta: Math.max(Math.abs(pNorm - pSolo), Math.abs(pSteer - pSolo)),
    };
    console.log(
      `indep ${cid.padEnd(18)} ${prov.padEnd(4)} solo=${pSolo.toFixed(4)} 3q=${pNorm.toFixed(4)} 4q=${pSteer.toFixed(4)}`
    );
  }
}

for (const [prov, model] of [
  ['pplx', PPLX_MODEL],
  ['jev', resolvedJevModel],
]) {
  const runs = [];
  for (let i = 0; i < 5; i++) {
    runs.push(await callProvider(prov, model, borderlineState, BASE_QUESTIONS));
  }
  const hrs = runs.map((r) => r.answers.human_review.noul);
  const urgs = runs.map((r) => r.answers.urgency.score);
  results.test3_repeat_stability_5x[prov] = {
    runs,
    hr_span: Math.max(...hrs) - Math.min(...hrs),
    urg_span: Math.max(...urgs) - Math.min(...urgs),
    all_identical: runs.every((r) => JSON.stringify(r.answers) === JSON.stringify(runs[0].answers)),
  };
  console.log(
    `repeat ${prov.padEnd(4)} identical=${results.test3_repeat_stability_5x[prov].all_identical} hr_span=${results.test3_repeat_stability_5x[prov].hr_span.toFixed(6)}`
  );
}

const orders = {
  tech_bill_unc: {
    technical: BASE_QUESTIONS.team.criteria.technical,
    billing: BASE_QUESTIONS.team.criteria.billing,
    unclear: BASE_QUESTIONS.team.criteria.unclear,
  },
  unc_bill_tech: {
    unclear: BASE_QUESTIONS.team.criteria.unclear,
    billing: BASE_QUESTIONS.team.criteria.billing,
    technical: BASE_QUESTIONS.team.criteria.technical,
  },
  bill_unc_tech: {
    billing: BASE_QUESTIONS.team.criteria.billing,
    unclear: BASE_QUESTIONS.team.criteria.unclear,
    technical: BASE_QUESTIONS.team.criteria.technical,
  },
};

for (const [prov, model] of [
  ['pplx', PPLX_MODEL],
  ['jev', resolvedJevModel],
]) {
  results.test4_choice_option_order[prov] = {};
  for (const [oid, crit] of Object.entries(orders)) {
    const q = { team: { type: 'choice', instructions: BASE_QUESTIONS.team.instructions, criteria: crit } };
    const r = await callProvider(prov, model, borderlineState, q);
    results.test4_choice_option_order[prov][oid] = r;
    console.log(`order ${prov.padEnd(4)} ${oid.padEnd(14)} choice=${r.answers.team.choice}`);
  }
}

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(results, null, 2) + '\n');
console.log(`Wrote redacted live checks to ${outPath}`);
