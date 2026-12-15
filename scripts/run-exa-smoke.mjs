#!/usr/bin/env node
// Opt-in live verification runner for Exa Decisions (POST https://api.exa.ai/search).
//
// Re-run whenever Exa updates Decisions or when docs/exa-decision/ examples
// change, so published numbers stay grounded in recorded live runs (never run
// automatically in CI; never writes API keys).
//
// Usage:
//   With EXA_API_KEY already set, preserve dated examples by using a new file.
//   node scripts/run-exa-smoke.mjs --out /path/to/new-record.json
import { checkExaResponse } from './check-exa-response.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outIdx = process.argv.indexOf('--out');
if (outIdx !== -1 && !process.argv[outIdx + 1]) throw new Error('Expected a path after --out');
const outPath =
  outIdx !== -1 && process.argv[outIdx + 1]
    ? path.resolve(process.argv[outIdx + 1])
    : path.join(repoRoot, 'examples/exa-decision-smoke/smoke-results.json');

const API_KEY = process.env.EXA_API_KEY;
if (!API_KEY) {
  console.error('Set EXA_API_KEY in your environment to run Exa Decisions live checks.');
  process.exit(1);
}

async function callExa(body) {
  const t0 = Date.now();
  const res = await fetch('https://api.exa.ai/search', {
    redirect: 'error',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
    },
    body: JSON.stringify(body),
  });
  const elapsed_ms = Date.now() - t0;
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} (${elapsed_ms}ms)`);
  }
  const raw = JSON.parse(text);
  checkExaResponse(body, raw);
  return {
    recorded_at: new Date().toISOString(),
    endpoint: 'https://api.exa.ai/search',
    http_status: res.status,
    elapsed_ms,
    raw_response_bytes: Buffer.byteLength(text, 'utf8'),
    request: body,
    raw,
  };
}

function compact(rec) {
  return {
    recorded_at: rec.recorded_at,
    endpoint: rec.endpoint,
    http_status: rec.http_status,
    elapsed_ms: rec.elapsed_ms,
    raw_response_bytes: rec.raw_response_bytes,
    request: rec.request,
    response: {
      requestId: rec.raw.requestId,
      resolvedSearchType: rec.raw.resolvedSearchType,
      costDollars: rec.raw.costDollars,
      output: rec.raw.output,
      decisions: rec.raw.decisions,
      results: (rec.raw.results || []).map((r) => ({
        title: r.title,
        url: r.url,
        publishedDate: r.publishedDate,
      })),
    },
  };
}

const dualReq = {
  query: 'Supabase (https://supabase.com) open source Postgres platform company',
  type: 'auto',
  numResults: 8,
  contents: { highlights: { maxCharacters: 250 } },
  outputSchema: {
    type: 'object',
    properties: {
      company_name: { type: 'string' },
      primary_database: { type: 'string' },
      official_website: { type: 'string' },
    },
    required: ['company_name', 'primary_database', 'official_website'],
  },
  decisions: {
    decisionPrompt:
      'Answer about Supabase, the developer platform at https://supabase.com. Ignore unrelated entities.',
    questions: {
      is_open_source: {
        type: 'noul',
        instructions: 'Is Supabase built around an open-source Postgres platform?',
        criteria: {
          true: 'Official sources or docs describe Supabase as an open-source Postgres developer platform.',
          false: 'Supabase is closed-source or not Postgres-based.',
        },
      },
      status: {
        type: 'choice',
        instructions: "What is Supabase's operating status today?",
        criteria: {
          operating: 'Actively operating as an independent company',
          acquired: 'Acquired by or merged into another company',
          shut_down: 'Shut down or discontinued',
        },
      },
      developer_fit: {
        type: 'score',
        instructions: 'How strongly does Supabase fit a developer-infrastructure ICP?',
        criteria: [
          'Not a software or developer company',
          'Software, not aimed at developers',
          'Partly aimed at developers',
          'Core developer-infrastructure platform',
        ],
      },
      evidence_sufficiency: {
        type: 'score',
        instructions: 'How complete and authoritative are the retrieved pages for answering these questions?',
        criteria: [
          'No relevant evidence',
          'Weak or indirect mentions only',
          'Mostly supported with minor gaps',
          'Directly confirmed by authoritative sources',
        ],
      },
    },
  },
};

const thinReq = {
  query: 'Zelquor Photonics Inc zelquor-photonics-nonexistent.example 2026 Series C valuation',
  type: 'auto',
  numResults: 5,
  contents: { highlights: { maxCharacters: 250 } },
  decisions: {
    decisionPrompt:
      'Answer strictly about Zelquor Photonics Inc. at https://zelquor-photonics-nonexistent.example. Do not guess from similarly named companies.',
    questions: {
      raised_series_c: {
        type: 'noul',
        instructions: 'Did Zelquor Photonics Inc. raise a Series C round in 2026?',
      },
      status: {
        type: 'choice',
        instructions: "What is Zelquor Photonics Inc.'s operating status?",
        criteria: {
          operating: 'Actively operating',
          acquired: 'Acquired',
          shut_down: 'Shut down',
        },
      },
      evidence_sufficiency: {
        type: 'score',
        instructions: 'How much direct evidence do the retrieved pages provide about Zelquor Photonics Inc.?',
        criteria: [
          'No direct evidence about this entity',
          'Sparse or ambiguous mentions',
          'Partial coverage',
          'Clear authoritative coverage',
        ],
      },
    },
  },
};

const c1 = compact(await callExa(dualReq));
console.log(
  `check1_dual  ms=${c1.elapsed_ms} bytes=${c1.raw_response_bytes} cost=${JSON.stringify(c1.response.costDollars)} output=${JSON.stringify(c1.response.output?.content)}`
);

const c2 = compact(await callExa(thinReq));
console.log(
  `check2_thin  ms=${c2.elapsed_ms} bytes=${c2.raw_response_bytes} cost=${JSON.stringify(c2.response.costDollars)} ev_suff=${c2.response.decisions?.answers?.evidence_sufficiency?.score}`
);

const existing = fs.existsSync(outPath) ? JSON.parse(fs.readFileSync(outPath, 'utf8')) : {};
const out = {
  date: new Date().toISOString().slice(0, 10),
  note: 'Compact REST checks. Any hosted MCP summary retains its original date. Highlights omitted.',
  records: {
    check1_dual_decisions_and_output_schema: c1,
    check2_thin_coverage_uncertainty: c2,
    ...(existing.records?.check3_mcp_compact_playwright
      ? { check3_mcp_compact_playwright: existing.records.check3_mcp_compact_playwright }
      : {}),
  },
};

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + '\n');
console.log(`Wrote redacted Exa live checks to ${outPath}`);
