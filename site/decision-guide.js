// Recorded choices for the conference claim. The exercise makes no API calls.
(() => {
  const byId = (id) => document.getElementById(id);
  const choices = [
    ['Gemini 4 Hydrogen', 'Find out more'],
    ['Gemini Decision 2', 'Find out more'],
    ['Gemini 3.5 Flash-Lite', 'Keep it'],
    ['Perplexity Decider', 'Keep it'],
    ['TypeSafe Jev', 'Keep it'],
  ];
  const feedback = {
    keep: 'Would a link to a seat reservation also fit those words?',
    fix: 'Did the organiser rule out a live stream?',
    check: 'I’d ask the organiser whether someone at home can watch live.',
  };
  const buttons = document.querySelectorAll('#choices [data-pick]');
  for (const button of buttons) {
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
      const answer = document.createElement('p');
      answer.textContent = feedback[button.dataset.pick];
      const label = document.createElement('div');
      label.className = 'dm-tag';
      label.textContent = 'We asked five models what to do with “You can join online”';
      const rows = choices.map(([model, choice]) => {
        const row = document.createElement('div');
        row.className = 'dm-vote';
        const verdict = document.createElement('strong');
        verdict.textContent = choice;
        row.append(model, verdict);
        return row;
      });
      byId('outcome').replaceChildren(answer, label, ...rows);
    });
  }

  // Each option holds the mean USD cost per second-day listing, all three questions together.
  function updateEstimate() {
    const volume = Number(byId('volume').value);
    const model = byId('provider').selectedOptions[0];
    byId('bill').textContent = (volume * Number(model.value)).toLocaleString('en-US', {
      style: 'currency', currency: 'USD', maximumFractionDigits: volume === 1000 ? 4 : 2,
    });
    byId('count').textContent = (volume * 3).toLocaleString('en-US') + ' judgments a month';
    const extra = Number(model.dataset.false);
    const hits = Number(model.dataset.hit);
    const partial = hits - Number(model.dataset.correct);
    byId('alert-count').textContent = `${model.text} flagged ${hits} of the 32 listings that needed attention. ` +
      (extra ? `It also raised ${extra} false alert${extra === 1 ? '' : 's'}.` : 'It raised no false alerts.');
    byId('alert-detail').textContent = partial
      ? `On ${partial} of those ${hits} listings, it missed or misread at least one change we cared about. The alert tells you where to look. Check the announcement before updating the listing.`
      : 'On all 32, it identified every change we cared about. We’d still test it on our own listings before letting it update them automatically.';
  }
  for (const id of ['provider', 'volume']) byId(id).addEventListener('change', updateEstimate);
  updateEstimate();

  byId('copy').addEventListener('click', async () => {
    const prompt = byId('prompt');
    try {
      await navigator.clipboard.writeText(prompt.innerText);
      byId('copied').textContent = 'Copied';
    } catch {
      window.getSelection().selectAllChildren(prompt);
      byId('copied').textContent = 'Text selected. Use your copy command.';
    }
  });
})();
