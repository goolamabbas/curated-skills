;(() => {
  const reply = document.querySelector('.pplx-promise [data-pp-reply]');
  if (!reply) return;
  const panel = reply.closest('.pplx-promise');
  const button = panel.querySelector('button');
  const label = panel.querySelector('[data-pp-list]');
  const reason = panel.querySelector('[data-pp-reason]');
  const initial = [button.textContent, label.textContent, reason.textContent];
  button.hidden = false;
  button.addEventListener('click', () => {
    reply.hidden = !reply.hidden;
    button.setAttribute('aria-pressed', String(!reply.hidden));
    button.textContent = reply.hidden ? initial[0] : 'Undo the last message';
    label.textContent = reply.hidden ? initial[1] : 'Take it off the list';
    reason.textContent = reply.hidden ? initial[2] : 'All three marked it closed. The original promise is still highlighted.';
  });
})();

// The two recorded chats differ only in speaker order. Offsets are zero-based.
;(() => {
  const panel = document.querySelector('.pp-jump')
  if (!panel) return
  const chats = [{"state": "Jo: I'll send the slides.\nMina: I'll send the slides.", "quote": "I'll send the slides.", "start": 32, "end": 53}, {"state": "Mina: I'll send the slides.\nJo: I'll send the slides.", "quote": "I'll send the slides.", "start": 6, "end": 27}]
  const lines = panel.querySelectorAll('.pp-thread > div')
  const note = panel.querySelector('[data-jump-note]')
  const actions = panel.querySelector('.pp-actions')
  let order = 0, method = ''
  function show() {
    const {state, quote, start, end} = chats[order]
    const chars = Array.from(state)
    // Search and recorded positions use the same units for these ASCII chats.
    const from = method === 'position' ? start : state.indexOf(quote)
    const to = method === 'position' ? end : from + quote.length
    const selected = chars.slice(0, from).join('').split('\n').length - 1
    const excerpt = chars.slice(from, to).join('')
    const names = state.split('\n').map(line => line.split(':')[0])
    lines.forEach((line,i) => {
      line.querySelector('b').textContent = names[i]
      line.querySelector('span').textContent = i === selected ? excerpt : quote
      line.querySelector('span').classList.toggle('pp-hit', !!method && i === selected)
    })
    for (const button of actions.querySelectorAll('button:not([data-how=swap])')) {
      button.setAttribute('aria-pressed', String(method === button.dataset.how))
    }
    const who = names[selected]
    const explanation = !method ? 'Try both ways of opening Mina’s message.' :
      method === 'position' ? 'Mina’s message opens. Both Perplexity models pointed to her words.' :
      who === 'Jo' ? 'Jo’s message opens. The words match, but Jo isn’t the person you meant to follow up with.' :
      'Mina’s message opens because she happens to be first this time.'
    note.textContent = method
      ? explanation + ` Start at ${from}, stop before ${to}.`
      : explanation
  }
  for (const button of actions.querySelectorAll('button')) button.addEventListener('click', () => {
    if (button.dataset.how === 'swap') order = 1 - order
    else method = button.dataset.how
    show()
  })
  actions.hidden = false
  show()
})()
