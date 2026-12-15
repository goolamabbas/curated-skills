# Extract fields and ask for judgments in one Exa search

This [recorded Supabase call](smoke-results.json) shows how to read two parts of the same response. The search terms already include “open source Postgres”, so the result tells us little about how well Exa can discover that fact independently.

Use `outputSchema` for exact fields and `decisions` for judgments. The citations in `output.grounding` apply to extracted fields. Verify each judgment against its own evidence.

The command below reproduces the **request** used for Supabase on 9 December 2026. It runs a paid search. Supply `EXA_API_KEY` securely in the environment. The 250-character highlight setting is a request for shorter excerpts. Returned lengths and scores can vary.

```bash
curl -s -X POST "https://api.exa.ai/search" \
  -H "Content-Type: application/json" \
  -H "x-api-key: $EXA_API_KEY" \
  -d '{
    "query": "Supabase (https://supabase.com) open source Postgres platform company",
    "type": "auto",
    "numResults": 8,
    "contents": { "highlights": { "maxCharacters": 250 } },
    "outputSchema": {
      "type": "object",
      "properties": {
        "company_name": { "type": "string" },
        "primary_database": { "type": "string" },
        "official_website": { "type": "string" }
      },
      "required": ["company_name", "primary_database", "official_website"]
    },
    "decisions": {
      "decisionPrompt": "Answer about Supabase, the developer platform at https://supabase.com. Ignore unrelated entities.",
      "questions": {
        "is_open_source": {
          "type": "noul",
          "instructions": "Is Supabase built around an open-source Postgres platform?",
          "criteria": {
            "true": "Official sources or docs describe Supabase as an open-source Postgres developer platform.",
            "false": "Supabase is closed-source or not Postgres-based."
          }
        },
        "status": {
          "type": "choice",
          "instructions": "What is Supabase\u0027s operating status today?",
          "criteria": {
            "operating": "Actively operating as an independent company",
            "acquired": "Acquired by or merged into another company",
            "shut_down": "Shut down or discontinued"
          }
        },
        "developer_fit": {
          "type": "score",
          "instructions": "How strongly does Supabase fit a developer-infrastructure ICP?",
          "criteria": [
            "Not a software or developer company",
            "Software, not aimed at developers",
            "Partly aimed at developers",
            "Core developer-infrastructure platform"
          ]
        },
        "evidence_sufficiency": {
          "type": "score",
          "instructions": "How complete and authoritative are the retrieved pages for answering these questions?",
          "criteria": [
            "No relevant evidence",
            "Weak or indirect mentions only",
            "Mostly supported with minor gaps",
            "Directly confirmed by authoritative sources"
          ]
        }
      }
    }
  }'
```

## Recorded answer excerpt

The company name, database and website appear together in the extracted fields. The four judgments appear separately. The overall evidence rating of 2.9 out of 3 cannot tell you which passage supports each judgment. The compact record omits the highlights.

```json
{
  "costDollars": { "total": 0.007, "search": { "neural": 0.007 } },
  "output": {
    "content": {
      "company_name": "Supabase",
      "primary_database": "Postgres",
      "official_website": "https://supabase.com"
    }
  },
  "decisions": {
    "answers": {
      "is_open_source": { "type": "noul", "noul": 1 },
      "status": { "type": "choice", "choice": "operating", "probabilities": { "operating": 1, "acquired": 0, "shut_down": 0 }, "confidence": 1 },
      "developer_fit": { "type": "score", "score": 3, "probabilities": { "0": 0, "1": 0, "2": 0, "3": 1 }, "confidence": 1 },
      "evidence_sufficiency": { "type": "score", "score": 2.9, "probabilities": { "0": 0, "1": 0, "2": 0.09, "3": 0.91 }, "confidence": 0.91 }
    }
  }
}
```
