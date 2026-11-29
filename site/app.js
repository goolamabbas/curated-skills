const copyStatus = document.querySelector('#copy-status');

document.querySelectorAll('button.copy').forEach((button) => {
  const defaultLabel = button.dataset.label || button.textContent;
  button.addEventListener('click', async () => {
    const code = button.closest('.code-wrap').querySelector('code');
    const text = code.textContent;
    button.textContent = 'Copying…';
    try {
      await Promise.race([
        navigator.clipboard.writeText(text),
        new Promise((_, reject) => setTimeout(() => reject(new Error('Clipboard unavailable')), 1200)),
      ]);
      button.textContent = 'Copied';
      if (copyStatus) copyStatus.textContent = 'Copied to clipboard.';
      setTimeout(() => {
        button.textContent = defaultLabel;
      }, 2000);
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
