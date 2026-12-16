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
    if (parent.matches('.pplx-case [data-results]')) {
      parent.hidden = false;
      parent.closest('.pplx-case').querySelector('[data-policy]').hidden = false;
    }
    parent = parent.parentElement;
  }
}

window.addEventListener('hashchange', revealAnchor);
window.addEventListener('DOMContentLoaded', revealAnchor);
