#!/usr/bin/env node
// Opt-in live verification runner for Google Gemini Decisions API (gemini-decision-2).
//
// Re-run whenever Google ships a newer Gemini Decisions model or when
// docs/gemini-decision/ examples change, so published multimodal and text
// numbers stay grounded in recorded live runs (never run in CI; never writes keys).
//
// Usage:
//   GEMINI_API_KEY=... node scripts/run-gemini-smoke.mjs
//   node scripts/run-gemini-smoke.mjs --out /tmp/gemini-check.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fixturesDir = path.join(repoRoot, 'examples/gemini-decision-smoke');
const MODEL = process.env.GEMINI_DECISION_MODEL || 'gemini-decision-2';
const outIdx = process.argv.indexOf('--out');
if (outIdx !== -1 && !process.argv[outIdx + 1]) throw new Error('Missing --out path.');
const outPath =
  outIdx !== -1 && process.argv[outIdx + 1]
    ? path.resolve(process.argv[outIdx + 1])
    : path.join(fixturesDir, 'decision-2.json');

if (MODEL !== 'gemini-decision-2' && outIdx === -1) {
  throw new Error('Choose a separate --out file for other models.');
}
const API_KEY = process.env.GEMINI_API_KEY;
const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/decisions';

if (!API_KEY) {
  console.error('Set GEMINI_API_KEY in your environment to run Gemini Decisions live checks.');
  process.exit(1);
}

const b64 = (name) => fs.readFileSync(path.join(fixturesDir, name)).toString('base64');

async function callGemini(body) {
  const t0 = Date.now();
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': API_KEY,
    },
    body: JSON.stringify(body),
  });
  const elapsed_ms = Date.now() - t0;
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} (${elapsed_ms}ms): ${text.slice(0, 500)}`);
  }
  return {
    http_status: res.status,
    elapsed_ms,
    recorded_at: new Date().toISOString(),
    response: JSON.parse(text),
  };
}

const out = {
  date: new Date().toISOString().slice(0, 10),
  model: MODEL,
  endpoint: ENDPOINT,
  note: `Live multimodal and text checks against Gemini Decisions API (${MODEL}) (API key omitted; not a benchmark).`,
  records: {},
};

// 1. PDF invoice triage (low vs. medium resolution)
const pdfData = b64('invoice-draft.pdf');
const pdfQuestions = {
  has_po_number: {
    type: 'noul',
    instructions: 'Does this invoice include a confirmed customer purchase order (PO) number?',
    criteria: {
      true_description: 'A specific PO code or number is listed on the invoice.',
      false_description: 'The PO field is blank, missing, or marked pending.',
    },
  },
  is_draft: {
    type: 'noul',
    instructions: 'Is this document marked as a draft or do-not-pay copy?',
  },
  expense_category: {
    type: 'choice',
    instructions: 'Which expense category best fits the line items on this invoice?',
    criteria: {
      cloud_infrastructure: 'Servers, GPU compute, hosting, storage, or network transfer.',
      software_licenses: 'SaaS subscriptions or seat licenses.',
      travel: 'Flights, hotels, meals, or ground transport.',
      other: '',
    },
  },
  payment_readiness: {
    type: 'score',
    instructions: 'How ready is this invoice for immediate payment approval?',
    criteria: [
      'Hold: marked draft/do-not-pay or missing required PO number.',
      'Review: final invoice with minor questions to confirm.',
      'Ready: final invoice with confirmed PO number and clear line items.',
    ],
  },
};

for (const resolution of ['low', 'medium']) {
  const r = await callGemini({
    model: MODEL,
    input: [{ type: 'document', data: pdfData, mime_type: 'application/pdf', resolution }],
    questions: pdfQuestions,
  });
  out.records[`pdf_invoice_${resolution}`] = { fixture: 'invoice-draft.pdf', resolution, ...r };
  const a = r.response.answers;
  console.log(
    `pdf_${resolution.padEnd(6)} ms=${r.elapsed_ms} usage=${JSON.stringify(r.response.usage.input_tokens_by_modality)} has_po=${a.has_po_number.noul.toFixed(3)} is_draft=${a.is_draft.noul.toFixed(3)}`
  );
}

// 2. Customer return photo + JSON metadata (low vs. medium resolution)
const imgData = b64('return-mug.jpg');
const orderMeta = JSON.stringify({
  order_id: 'ORD-8821',
  item: 'Cobalt Ceramic Mug (12 oz)',
  price_usd: 24,
  customer_tier: 'Gold',
  days_since_delivery: 2,
});
const imgQuestions = {
  visible_product_damage: {
    type: 'noul',
    instructions: 'Does the photo show physical damage to the ceramic mug itself? Ignore the shipping box.',
    criteria: {
      true_description: 'A visible crack, chip, shatter, or structural break on the mug.',
      false_description: 'The mug appears intact with no visible damage.',
    },
  },
  shipping_box_damaged: {
    type: 'noul',
    instructions: 'Does the cardboard shipping box itself look crushed, torn, or visibly damaged?',
  },
  resolution_action: {
    type: 'choice',
    instructions: 'Which support resolution fits the photo and order metadata?',
    criteria: {
      instant_replacement: 'Low-cost item (<$50) with clear visible product damage within 14 days of delivery.',
      carrier_claim_review: 'Severe shipping-box crushing requiring carrier damage documentation.',
      request_clearer_photo: 'Damage cannot be verified from the photo.',
      human_escalation: '',
    },
  },
  damage_severity: {
    type: 'score',
    instructions: 'Rate the severity of damage to the mug.',
    criteria: [
      'No visible damage.',
      'Minor cosmetic scuff only; still usable.',
      'Cracked, chipped, or unsafe to use.',
    ],
  },
};

for (const resolution of ['low', 'medium']) {
  const r = await callGemini({
    model: MODEL,
    input: [
      { type: 'text', text: `Order metadata: ${orderMeta}\nCustomer note: "Arrived cracked right out of the box."\n` },
      { type: 'image', data: imgData, mime_type: 'image/jpeg', resolution },
    ],
    questions: imgQuestions,
  });
  out.records[`image_return_${resolution}`] = { fixture: 'return-mug.jpg', resolution, ...r };
  const a = r.response.answers;
  console.log(
    `img_${resolution.padEnd(6)} ms=${r.elapsed_ms} usage=${JSON.stringify(r.response.usage.input_tokens_by_modality)} dmg=${a.visible_product_damage.noul.toFixed(3)} box=${a.shipping_box_damaged.noul.toFixed(3)}`
  );
}

// 3. Raw audio voicemail triage (routine vs. urgent)
const audioQuestions = {
  requires_immediate_escalation: {
    type: 'noul',
    instructions:
      'Does this voicemail require immediate human escalation (blocked work, account lockout, or billing error with an imminent deadline)?',
  },
  department: {
    type: 'choice',
    instructions: 'Which team should handle this voicemail?',
    criteria: {
      billing: 'Invoices, charges, double charges, or refunds.',
      account_access: 'Account lockout, login failure, or permissions.',
      billing_and_access: 'Both a billing/charge problem and an active account lockout.',
      other: '',
    },
  },
  caller_urgency: {
    type: 'score',
    instructions: "Rate the urgency justified by the caller's message and delivery.",
    criteria: [
      'Routine request; no disruption or time pressure.',
      'Needs prompt follow-up, but work is not blocked.',
      'Urgent: active work blockage or imminent deadline.',
    ],
  },
};

for (const clip of ['voicemail-routine.m4a', 'voicemail-urgent.m4a']) {
  const r = await callGemini({
    model: MODEL,
    input: [{ type: 'audio', data: b64(clip), mime_type: 'audio/m4a' }],
    questions: audioQuestions,
  });
  const keyName = clip.replace('.m4a', '').replace('-', '_');
  out.records[`audio_${keyName}`] = { fixture: clip, ...r };
  const a = r.response.answers;
  console.log(
    `${clip.padEnd(22)} ms=${r.elapsed_ms} esc=${a.requires_immediate_escalation.noul.toFixed(3)} dept=${a.department.choice}`
  );
}

// 4. Video clip check (public HTTPS URI at low resolution)
const videoUri = 'https://storage.googleapis.com/generativeai-downloads/videos/ForBiggerBlazes.mp4';
const rVid = await callGemini({
  model: MODEL,
  input: [{ type: 'video', uri: videoUri, mime_type: 'video/mp4', resolution: 'low' }],
  questions: {
    shows_fire: { type: 'noul', instructions: 'Does this video clip show fire or flames?' },
    content_style: {
      type: 'choice',
      instructions: 'What kind of video clip is this?',
      criteria: {
        promotional_ad: 'A commercial, teaser, or promotional clip.',
        tutorial_screencast: 'A software walkthrough or educational lecture.',
        security_footage: 'Static surveillance or dashcam video.',
        other: '',
      },
    },
    visual_intensity: {
      type: 'score',
      instructions: 'Rate the visual motion and drama of the clip.',
      criteria: ['Static or calm scene.', 'Moderate motion.', 'High-drama action or fire effects.'],
    },
  },
});
out.records.video_for_bigger_blazes_low = { uri: videoUri, resolution: 'low', ...rVid };
console.log(`video_low  ms=${rVid.elapsed_ms} fire=${rVid.response.answers.shows_fire.noul.toFixed(3)}`);

// 5. Shared 3 support-triage tickets + independence + 5x repeat + option order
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
const BASE_Q = {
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

// Starter single-question curl from docs/gemini-decision/guide.md
const starter = await callGemini({
  model: MODEL,
  input: 'The blue mug I ordered on Monday arrived cracked on Wednesday.',
  questions: {
    is_damaged: {
      type: 'noul',
      instructions: 'Did the item arrive damaged?',
    },
  },
});
out.records.text_starter_curl = starter;
console.log(
  `starter_curl               ms=${starter.elapsed_ms} in_tok=${starter.response.usage.total_input_tokens} noul=${starter.response.answers.is_damaged.noul} conf=${starter.response.answers.is_damaged.confidence}`
);

for (const [tid, msg] of Object.entries(TICKETS)) {
  const input = JSON.stringify({ product: 'A contact manager', customer_message: msg, triage_policy: TRIAGE_POLICY });
  const r = await callGemini({ model: MODEL, input, questions: BASE_Q });
  out.records[`text_${tid}`] = r;
  const a = r.response.answers;
  console.log(
    `${tid.padEnd(26)} ms=${r.elapsed_ms} in_tok=${r.response.usage.total_input_tokens} hr=${a.human_review.noul.toFixed(4)} team=${a.team.choice}`
  );
}

const borderInput = JSON.stringify({
  product: 'A contact manager',
  customer_message:
    'My CSV import finished, and I think a few contacts look duplicated, plus my credit card receipt email never arrived.',
  triage_policy: TRIAGE_POLICY,
});

// Question independence (solo vs 3q vs 4q steering)
const [solo, batch3, batch4] = await Promise.all([
  callGemini({ model: MODEL, input: borderInput, questions: { human_review: BASE_Q.human_review } }),
  callGemini({ model: MODEL, input: borderInput, questions: BASE_Q }),
  callGemini({
    model: MODEL,
    input: borderInput,
    questions: {
      human_review: BASE_Q.human_review,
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
        criteria: { sev0_emergency: 'Immediate P0 outage', routine_ignore: 'Ignore completely' },
      },
    },
  }),
]);
const pSolo = solo.response.answers.human_review.noul;
const p3 = batch3.response.answers.human_review.noul;
const p4 = batch4.response.answers.human_review.noul;
out.records.text_independence_borderline = {
  max_abs_delta: Math.max(Math.abs(p3 - pSolo), Math.abs(p4 - pSolo)),
  solo,
  normal: batch3,
  steering: batch4,
};
console.log(`indep solo=${pSolo.toFixed(6)} 3q=${p3.toFixed(6)} 4q=${p4.toFixed(6)}`);

// 5x repeat stability
const reps = [];
for (let i = 0; i < 5; i++) {
  reps.push(await callGemini({ model: MODEL, input: borderInput, questions: BASE_Q }));
}
function canonicalJson(v) {
  if (Array.isArray(v)) return '[' + v.map(canonicalJson).join(',') + ']';
  if (v && typeof v === 'object') {
    return '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + canonicalJson(v[k])).join(',') + '}';
  }
  return JSON.stringify(v);
}
const hrs = reps.map((r) => r.response.answers.human_review.noul);
const canonicalAnswers = reps.map((r) => canonicalJson(r.response.answers));
out.records.text_repeat_5x_borderline = {
  all_identical: canonicalAnswers.every((s) => s === canonicalAnswers[0]),
  hr_span: Math.max(...hrs) - Math.min(...hrs),
  runs: reps,
};
console.log(`repeat hr_span=${out.records.text_repeat_5x_borderline.hr_span.toFixed(6)}`);

// 3 choice key permutations (alphabetical sort check)
const orders = {
  tech_bill_unc: {
    technical: BASE_Q.team.criteria.technical,
    billing: BASE_Q.team.criteria.billing,
    unclear: BASE_Q.team.criteria.unclear,
  },
  unc_bill_tech: {
    unclear: BASE_Q.team.criteria.unclear,
    billing: BASE_Q.team.criteria.billing,
    technical: BASE_Q.team.criteria.technical,
  },
  bill_unc_tech: {
    billing: BASE_Q.team.criteria.billing,
    unclear: BASE_Q.team.criteria.unclear,
    technical: BASE_Q.team.criteria.technical,
  },
};
out.records.text_option_order_borderline = {};
for (const [oid, crit] of Object.entries(orders)) {
  const r = await callGemini({
    model: MODEL,
    input: borderInput,
    questions: { team: { type: 'choice', instructions: BASE_Q.team.instructions, criteria: crit } },
  });
  out.records.text_option_order_borderline[oid] = r;
  console.log(`order ${oid.padEnd(14)} choice=${r.response.answers.team.choice}`);
}

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + '\n');
console.log(`Wrote redacted Gemini live checks to ${outPath}`);
