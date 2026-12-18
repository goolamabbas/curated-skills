(() => {
  const demo = document.querySelector('.aa-demo');
  const controls = demo.querySelector('.aa-controls');
  const initial = demo.querySelector('.aa-card p').textContent;
  const replacement = demo.querySelector('p strong').textContent.slice(1,-1);
  const catalogue = demo.querySelector('.aa-files p').textContent;
  const output = controls.querySelector('[role=status]');
  const buttons = [...controls.querySelectorAll('button')];
  buttons.forEach((button,i) => button.addEventListener('click', () => {
    buttons.forEach(b => b.setAttribute('aria-pressed',String(b===button)));
    output.querySelector('strong').textContent = i ? 'The homepage card changed.' : 'Only the catalogue changed.';
    const lines = output.querySelectorAll('p');
    lines[0].textContent = i ? replacement : initial;
    lines[1].textContent = i ? catalogue : replacement;
    lines.forEach((line,j) => line.classList.toggle('edited',i!==j));
    output.hidden = false;
  }));
  demo.querySelectorAll('.aa-fallback').forEach(el=>el.hidden=true);
  controls.hidden=false;
})();
