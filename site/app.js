const copyStatus = document.querySelector('#copy-status');

document.querySelectorAll('button.copy').forEach((button) => {
  const defaultLabel = button.dataset.label || button.textContent;
  let resetTimer = null;
  const scheduleReset = (ms) => {
    if (resetTimer) clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      button.textContent = defaultLabel;
      resetTimer = null;
    }, ms);
  };
  button.addEventListener('click', async () => {
    const code = button.closest('.code-wrap').querySelector('code');
    const text = code.textContent;
    if (resetTimer) {
      clearTimeout(resetTimer);
      resetTimer = null;
    }
    button.textContent = 'Copying…';
    try {
      await Promise.race([
        navigator.clipboard.writeText(text),
        new Promise((_, reject) => setTimeout(() => reject(new Error('Clipboard unavailable')), 1200)),
      ]);
      button.textContent = 'Copied';
      if (copyStatus) copyStatus.textContent = 'Copied to clipboard.';
      scheduleReset(2000);
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(code);
      selection.removeAllRanges();
      selection.addRange(range);
      if (copyStatus) {
        copyStatus.textContent = 'Automatic copying was unavailable. The text is selected; use your copy command.';
      }
      button.textContent = 'Select & copy';
      scheduleReset(3000);
    }
  });
});

function revealAnchor() {
  if (!location.hash) return;
  const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (!el) return;
  let parent = el.parentElement;
  while (parent) {
    if (parent.tagName === 'DETAILS') parent.open = true;
    parent = parent.parentElement;
  }
}

window.addEventListener('hashchange', revealAnchor);
revealAnchor();

const exercise = document.querySelector('.slide-check');
if (exercise) {
  const cards = [...exercise.querySelectorAll('[data-case]')];
  const nav = exercise.querySelector('.slide-nav');
  const speech = window.speechSynthesis;
  let index = 0;
  function show(next) {
    speech?.cancel();
    cards[index].hidden = true;
    index = (next + cards.length) % cards.length;
    cards[index].hidden = false;
    cards[index].querySelector('details').open = false;
    nav.querySelector('strong').textContent = (index + 1) + ' of ' + cards.length;
  }
  nav.hidden = false;
  nav.querySelector('[data-prev]').onclick = () => show(index - 1);
  nav.querySelector('[data-next]').onclick = () => show(index + 1);
  if (speech && window.SpeechSynthesisUtterance) {
    for (const card of cards) {
      const play = card.querySelector('[data-speak]');
      play.hidden = false;
      play.onclick = () => {
        speech.cancel();
        const line = new SpeechSynthesisUtterance(card.querySelector('.spoken').textContent.slice(1, -1));
        line.lang = 'en-US';
        line.onerror = e => {
          if (e.error !== 'canceled' && e.error !== 'interrupted') play.hidden = true;
        };
        speech.speak(line);
      };
    }
    window.addEventListener('pagehide', () => speech.cancel());
  }
}
