# Implement Perplexity Decisions

Start from [api-snapshot.md](api-snapshot.md) and fetch live Perplexity docs
when pricing, limits, or models newer than v1.3 matter (see `SKILL.md`).

## Connect to the API

Send JSON to `POST https://api.perplexity.ai/v1/decisions` with bearer
authentication, or use `client.decisions.create()` in the official Python
(`perplexityai>=0.44.0`) or TypeScript (`@perplexity-ai/perplexity_ai>=0.39.0`)
SDKs. Note that as of SDK versions `0.50.0` (Python) and `0.45.0` (TypeScript),
generated types cover only `noul`, `choice`, and `score`—with no `mode`,
`locate`, or `search_results`. Use raw HTTP (or explicit casts) for `locate`
and `web_grounding`, and recheck on upgrade. Supply `model`, `state`, and
named `questions`; consume answers by question ID.

Require at least one question. Cap grounded requests at 100; a request containing
`locate` requires string state with no images and has at most 128 total
questions (100 with `mode: "web_grounding"`, where a page URL `state` returns
`400`). Other ungrounded requests have no universal question-count cap stated in
the checked documentation; enforce context and body limits. Omit undocumented
fields such as `temperature`. See [locate.md](locate.md) before building
extraction.

For public web evidence, choose the retrieval path using
[web-grounding.md](web-grounding.md). Keep evidence sufficiency separate from
transport success, answer validation and the application's action thresholds.

Use the project's HTTP client or a verified SDK interface. Do not assume
chat-completions compatibility or invent client methods.

Keep credentials server-side. Validate required configuration before
requests, and avoid exposing sensitive inputs in diagnostics.

## Design the decision

Define the downstream behavior before writing questions.

Supply the evidence needed for the judgment. Separate trusted policy from
untrusted content and distinguish missing evidence from negative evidence.
For example, state can contain `{"trusted_context": {"account_tier": "paid"},
"user_content": {"message": "Please refund my order"}}`. Set those fields from
their actual sources; labels alone do not confer trust. Keep behavioral instructions
and rubric definitions separate from quoted content. Policy documents needed as
evidence may belong in labeled context. Serialized state and image order reach the
model in place; preserve meaningful ordering. JSON separation is not a security
boundary—permissions and action validation remain in code.

Before enabling grounding on an object containing private context, review its
search-bound input. Reordering keys does not protect private fields; use the
[public-query guidance](web-grounding.md#choose-the-evidence-path) when the
workflow needs public retrieval alongside private evidence.

Use structured instructions when definitions or exclusions need clarity, while
preserving each type's criteria shape. Do not hide a complex reasoning task in a
vague classification question; show that decomposition retains the needed evidence.

For choice, describe category boundaries and include an appropriate
no-match outcome. For score, define observable ordered levels.
For multi-label behavior, consider a noul question per label.

For matching source text, use [locate](locate.md). When extracting a value through selection, construct candidates first
and preserve their source mapping. Check candidate coverage.

## Choose grouping and model

Preserve an explicitly selected model. Otherwise start evaluation with Standard,
Perplexity's documented default, especially for nuanced judgments or costly errors.
Consider Flash for clear, repetitive judgments at volume when it meets the same
application quality target. Compare complete billed usage and review workload;
a lower token rate does not establish a cheaper useful outcome.

Per `SKILL.md`, both v1.3 models evaluate a request's questions over shared
state (Perplexity notes questions can affect one another "a little" through
state). Give every question complete meaning, put shared evidence and policy in
state, keep the question set fixed while tuning, and do not treat grouped
questions as sequential steps.

Prefer a selected versioned name for evaluated deployments. Use an alias when
automatic upgrades are intentional and evaluated. Retired versions can also
reroute; the returned name echoes the request and does not establish immutable
serving identity. Check change notices and revalidate affected thresholds.

Keep state, images, and each question below the input limit with headroom.
Both models automatically split questions into consecutive groups if they do not
fit together, repeating and billing state per group. Choose groups deliberately
when shared context matters; automatic splitting need not preserve the intended
relationships. State plus a single question that cannot fit produces an
input-limit 400; shorten that input before resubmission. Also enforce the body
size limit. See the [snapshot](api-snapshot.md#grouping-models-and-billing).
Compare returned usage with expected grouping; elevated usage alone is not proof
of a split.

## Consume answers explicitly

Keep transport, decision interpretation, policy, and execution separable.

For score, distinguish the expected rubric index from probability on
individual levels. Choose the statistic that matches the policy.

Validate required answer IDs, types, and numeric values. A missing answer
is an integration failure, not probability zero.

Keep application explanations traceable to the rule and evidence used.
Do not label these explanations as the model's internal reasoning.

## Reference client (HTTP, retries, deadline, and rate limit)

A small thread-safe Python client that enforces a default 10 RPS throttle on
every call, respects `Retry-After`, caps total elapsed time with an explicit
deadline, and returns `None` for the unavailable-result path:

```python
import threading
import time
import httpx

DECISIONS_URL = "https://api.perplexity.ai/v1/decisions"


class DecisionsClient:
    def __init__(
        self,
        api_key: str,
        *,
        timeout_s: float = 30.0,
        total_deadline_s: float = 45.0,
        max_attempts: int = 3,
        min_interval_s: float = 0.11,  # stay under default 10 RPS org limit
    ) -> None:
        self.timeout_s = timeout_s
        self.total_deadline_s = total_deadline_s
        self.max_attempts = max_attempts
        self.min_interval_s = min_interval_s
        self._lock = threading.Lock()
        self._last_call_at = 0.0
        self._client = httpx.Client(
            headers={"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"},
        )

    def close(self) -> None:
        self._client.close()

    def __enter__(self) -> "DecisionsClient":
        return self

    def __exit__(self, *args) -> None:
        self.close()

    def _acquire_slot(self, deadline: float) -> bool:
        with self._lock:
            now = time.monotonic()
            slot = max(now, self._last_call_at + self.min_interval_s)
            if slot >= deadline:
                return False
            self._last_call_at = slot
        wait = slot - time.monotonic()
        if wait > 0:
            time.sleep(wait)
        return time.monotonic() < deadline

    def decide(self, payload: dict, *, retry_grounded_timeouts: bool = False) -> dict | None:
        """Return parsed JSON on HTTP 200 (with x-request-id logged), or None on failure."""
        is_grounded = payload.get("mode") == "web_grounding"
        deadline = time.monotonic() + self.total_deadline_s
        for attempt in range(self.max_attempts):
            if not self._acquire_slot(deadline):
                return None
            remaining = deadline - time.monotonic()
            if remaining <= 0:
                return None
            try:
                resp = self._client.post(
                    DECISIONS_URL,
                    json=payload,
                    timeout=min(self.timeout_s, remaining),
                )
            except httpx.ReadTimeout:
                if is_grounded and not retry_grounded_timeouts:
                    return None  # avoid double-billing completed grounded searches
                delay = min(2.0 ** attempt, 5.0)
                if attempt + 1 == self.max_attempts or time.monotonic() + delay >= deadline:
                    return None
                time.sleep(delay)
                continue
            except httpx.TransportError:
                delay = min(2.0 ** attempt, 5.0)
                if attempt + 1 == self.max_attempts or time.monotonic() + delay >= deadline:
                    return None
                time.sleep(delay)
                continue
            req_id = resp.headers.get("x-request-id")
            if resp.status_code == 200:
                try:
                    data = resp.json()
                except ValueError:
                    return None
                if isinstance(data, dict) and req_id:
                    data.setdefault("_request_id", req_id)
                return data
            if 400 <= resp.status_code < 500 and resp.status_code != 429:
                resp.raise_for_status()  # client/auth/size bug; do not retry
            if resp.status_code == 504 and is_grounded and not retry_grounded_timeouts:
                return None  # avoid double-billing completed grounded searches
            if resp.status_code in (429, 500, 502, 503, 504) and attempt + 1 < self.max_attempts:
                raw = resp.headers.get("Retry-After", "")
                try:
                    delay = max(0.0, float(raw))
                except ValueError:
                    delay = min(2.0 ** attempt, 5.0)
                if time.monotonic() + delay >= deadline:
                    return None
                time.sleep(delay)
                continue
            return None
        return None
```

Reuse one `DecisionsClient` instance per process (or coordinate throttling
externally across multiple workers; check `x-ratelimit-limit` on responses for
your organization's actual RPS cap). On `None` or a missing/wrong-typed answer
field, route to the unavailable path (never treat a missing answer as
probability `0`). Store raw returned probabilities alongside verdicts so
thresholds can be retuned later without re-querying the API.

## Handle operational failures

Use shared rate throttling across workers and models, plus bounded concurrency.
Concurrency alone does not enforce requests per second. Note that the official
Python SDK retries `429` and `5xx` twice by default (`max_retries=2`); set
`max_retries=0` or account for it in your retry budget so retries do not stack
or double-bill completed grounded searches. Budget other organization traffic
and token bursts against the [published limits](api-snapshot.md#limits-and-images).

| Response | Handling |
| --- | --- |
| 400, 401, 404, 405, 413 | Correct request, configuration, or size; do not retry unchanged. |
| 429 | Respect Retry-After; bound attempts and total elapsed time. |
| 504 or response timeout | Check workload size and question count; use bounded backoff. If repeated, reduce input or questions. A timeout alone does not identify an oversized image. |
| Other transient 5xx/network failure | Back off within a retry/time budget; avoid duplicate downstream actions. |

For repeated large-input timeouts, reduce input or questions within the overall
retry budget. Changing groups can change answers, so re-evaluate thresholds.
A client may time out before the gateway; extending its deadline cannot prevent
a gateway timeout.

Connection-establishment and connection-pool timeouts need handling according to
their cause and the overall retry budget.

Check status before parsing JSON; 404/405 may be empty and 504 may be HTML.
Branch on HTTP status. Read `error.message` for diagnosis and tolerate both
`invalid_request` and `invalid_request_error`; do not dispatch on one `type`
spelling, exact message wording, or the inconsistently typed `error.code`.
Use the project's timeout policy and the
[timeout starting values](api-snapshot.md#timeout-starting-values), then adjust
from measured workload behavior; 30 seconds may not suffice for large, split, or
grounded requests.

Use an explicit unavailable-result path. Ensure retries of inference
cannot duplicate downstream actions.

Check current request and image limits. Supply supported image data URLs,
not remote image links. Resize images client-side to stay within the documented
2,048-tile limit ([api-snapshot.md](api-snapshot.md#limits-and-images)) while
preserving the visual detail required by the question. Use returned
`usage.input_tokens` for billing rather than an image-size formula, and keep body
and total-input checks separate.

Record available request IDs, usage, timing, requested model, question
version, grouping, and policy version. Retain only appropriate input data.

## Compose a larger workflow when needed

The ticket-triage cookbook illustrates using probabilities to choose a
route and invoking a generative component only on selected cases:
https://docs.perplexity.ai/docs/cookbook/examples/decisions-api-ticket-triage/README.md

Adapt its policy to the application. For consequential routing, consider
urgent impact before label uncertainty and ordinary automation.

Use a separate call when earlier results determine new evidence.
Validate selected actions and arguments before execution.

Deliver the integration with sufficient configuration and usage guidance to run it.
