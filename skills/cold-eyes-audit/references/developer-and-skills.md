# Developer and skill checks

Use only the checks that matter for this draft. Report issues with the main review, in order of consequence.

## Can someone build what the guide promises?

Follow one complete example from the reader's starting point to an observable result. Identify the prerequisites they actually need at each step. Check that they can distinguish a local replay from a live request, see what leaves their machine and tell when charges begin. Don't initiate paid calls, run untrusted code or expose secrets while reviewing.

Reconstruct the request and response from what the reader sees. Compare fields, defaults, units, model and version with the recorded run. Verify important SDK behaviour in primary documentation when authorised. If snippets are shortened, check that the omitted material cannot change the reported result or cost. Mark proposed workflows separately from tested ones. Check that the reader can trace a returned value through the app's rule to the resulting action.

## Does the evidence support the comparison?

Check the source records for the same inputs, instructions, alternatives, time window and baseline. Identify consequential differences. Keep agreement with a reviewer distinct from correctness. Say what the sample supports. Don't demand an experiment for a claim the author never made.

## Can the reader use the package?

Compare the guide's promises and prompts with the skill description, actual instructions and shipped files. Check relative links, required references and scripts from a standalone copy when available. Look for missing dependencies, contradictory directions, secret exposure, unintended writes and commands that incur costs by default. Check that readers can distinguish an optional step from a requirement. State what you inspected and what you could not test if that affects the verdict.
