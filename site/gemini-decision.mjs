import { readFileSync } from 'node:fs';

const source = new URL('../docs/gemini-decision/assets/results.json', import.meta.url);
const { results } = JSON.parse(readFileSync(source, 'utf8'));
const answer = results.find(r => r.model === 'decision' && r.cond === 'pair' && r.b === 0 && r.a === 0).answer;
if (answer.choice !== 'many') throw new Error('Recheck the opening puzzle against the study.');

function lessonAnswers(rows) {
  const lookup = {};
  for (const row of rows) {
    if (!['pair', 'scriptImage'].includes(row.cond)) continue;
    const entry = lookup[row.b + '-' + row.a] ??= { key: row.key };
    entry[row.cond === 'pair' ? row.model : 'script'] = row.answer.choice;
  }
  if (Object.keys(lookup).length !== 32 || Object.values(lookup).some(x => !x.decision || !x.flash || !x.script))
    throw new Error('Incomplete listening game data');
  return lookup;
}

export function enhance(html) {
  const alternate = JSON.parse(readFileSync(new URL('alternate.json', source), 'utf8'));
  const data = JSON.stringify({ a: lessonAnswers(results), alt: lessonAnswers(alternate.results) });
  html = html.replace('class="gd-explore"', `class="gd-explore" data-records="${data.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')}"`);
  const marker = /<!-- gemini-start -->[\s\S]*?<!-- gemini-end -->/;
  if (!marker.test(html)) throw new Error('Missing Gemini exercise markers');
  const names = ['Large red star', 'Blue moon', 'Small red star', 'Yellow sun'];
  const buttons = names.map((name,i) => `<button type="button" aria-label="Tile ${i+1}, ${name}" aria-pressed="false"></button>`).join('');
  return html.replace('<!-- cue-list -->', cueList()).replace(marker, `<section class="gd-game" aria-label="Try a listening lesson">
    <div class="gd-top"><strong>“Tap the red star.”</strong>
    <button type="button" data-gd-play hidden>Play the recording</button></div>
    <div class="gd-board">
      <img src="assets/b0.png" width="800" height="215" alt="A large red star, a blue moon, a smaller red star and a yellow sun.">
      <div class="gd-tiles" role="group" aria-label="Tap the red star" hidden>${buttons}</div>
    </div>
    <div class="gd-live" role="status" aria-atomic="true">Which tiles fit? The lesson accepts only one.</div>
    <details>
      <summary>See what Gemini found</summary>
      <p><b>Gemini Decision 2 chose “More than one”</b> (${(answer.probabilities.many*100).toFixed(1)}%). We sent the picture and a recording together. We kept the answer key to ourselves.</p>
      <p><b>Our rule for the editor</b> · Set this puzzle aside for repair. A child could follow the instruction perfectly and still lose a point.</p>
    </details>
  </section>`);
}

// Use the recorded responses for each clip, including unknown answers.
function cueList() {
  const file = new URL('../docs/gemini-decision/assets/cues.json', import.meta.url);
  const { clips, results } = JSON.parse(readFileSync(file, 'utf8'));
  const groups = new Map();
  for (const [index, clip] of clips.entries()) {
    const labels = ['decision', 'flash'].map(model =>
      results.find(row => row.clip === index && row.model === model).answer.choice
    );
    const links = groups.get(clip.text) || [];
    const names = { one: 'One beep', two: 'Two beeps', silence: 'No beeps', 'quiet single': 'One quiet beep', 'quiet pair': 'Two quiet beeps', 'close pair': 'Two close beeps' };
    links.push(`<li><a href="assets/${clip.name}">${names[clip.condition]}</a><span>${labels.join(' · ')}</span></li>`);
    groups.set(clip.text, links);
  }
  return [...groups].map(([line, links]) =>
    `<p><b>${line}</b></p><ul class="gd-cue-list">${links.join('')}</ul>`
  ).join('');
}
