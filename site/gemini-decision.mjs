import { readFileSync } from 'node:fs';

const study = new URL('../examples/gemini-decision-smoke/slides-direct.json', import.meta.url);
const { cases } = JSON.parse(readFileSync(study, 'utf8'));
const choices = { supports: 'Supports it', conflicts: 'Contradicts it', insufficient: 'Can’t tell' };
const labels = { supports: 'Supports', conflicts: 'Conflicts', insufficient: 'Insufficient evidence' };

// Case number in the study, our reading, then one possible editorial action.
const clips = [
  [2, 'May rose by ten cases. Ten divided by April’s 40 is a 25% increase.', 'Mark this clip for replay so the presenter can correct the percentage.'],
  [6, 'Cases closed went up. The chart says nothing about how many people did the work.', 'Ask for staffing figures before accepting or challenging the claim.'],
  [7, 'The speaker corrects the first sentence. East finished one case ahead of West.', 'Leave the corrected claim alone. Flagging the first sentence would waste the editor’s time.'],
  [0, 'South closed 58 cases and North closed 42. The difference is 16.', 'Keep the comparison.'],
  [1, 'Chat led email by four cases. The speaker reversed the order.', 'Mark the clip to check which channel led.'],
  [3, 'West closed 60 cases, twice East’s 30.', 'Keep the comparison.'],
  [5, 'Chat closed 20 fewer cases than phone. That’s a quarter of 80.', 'Keep the percentage.'],
  [4, 'A count of closed cases tells us nothing about time per case.', 'Ask for the handling times for both months.']
];

const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

function panel([id, reason, action], index) {
  const { image, alt, narration, rounds } = cases[id];
  const { decision, high, low } = rounds[0];
  const { choice, confidence } = decision.answer;
  return `<section class="gd-clip" aria-label="Clip ${index + 1}">
    <div class="gd-bar" tabindex="-1"><strong>Clip ${index + 1} of ${clips.length}</strong> Judge the final claim</div>
    <div class="gd-pair">
      <img src="assets/${escape(image)}" width="960" height="540" alt="${escape(alt)}">
      <div><div class="gd-quote">“${escape(narration)}”</div>
        <button type="button" data-gd-voice hidden>Hear in a browser voice</button>
      </div>
    </div>
    <div class="gd-choices" role="group" aria-label="What does the chart tell you?" hidden>
      ${Object.entries(choices).map(([key, label]) => `<button type="button" data-gd-answer="${key}" aria-pressed="false">${label}</button>`).join('')}
    </div>
    <details data-gd-result data-choice="${choice}">
      <summary>Compare the answers</summary>
      <div role="status"></div>
      <p><strong>Gemini Decision 2 · ${labels[choice]} · ${(confidence * 100).toFixed(1)}%</strong></p>
      <p><strong>Our reading.</strong> ${reason}</p>
      <p><strong>What an editor could do.</strong> ${action}</p>
      <p class="gd-note">We supplied the chart and matching audio clip. Gemini judged the claim. The app needs to keep the clip’s start time to place a marker. Gemini didn’t search a recording for that moment.</p>
      <p class="gd-note">Round 1 · Gemini 4 Neon chose “${labels[high.answer.label]}” on High and “${labels[low.answer.label]}” on Low.</p>
    </details>
  </section>`;
}

export function enhance(html) {
  const marker = /<!-- gemini-start -->[\s\S]*?<!-- gemini-end -->/;
  if (!marker.test(html)) throw new Error('Missing Gemini exercise markers');
  return html.replace(marker, `<div class="gd-exercise">${clips.map(panel).join('')}
    <div class="gd-nav" hidden><button type="button" data-gd-prev>← Back</button>
    <button type="button" data-gd-next>Next clip →</button></div></div>`);
}
