// Without JavaScript the excerpts, rule and recorded comparison read in order.
document.querySelectorAll('.pplx-case').forEach((exercise) => {
  const policy = exercise.querySelector('[data-policy]');
  const results = exercise.querySelector('[data-results]');
  policy.hidden = true;
  results.hidden = true;

  function choices(group, reveal) {
    const feedback = group.querySelector('[role="status"]');
    const buttons = [...group.querySelectorAll('[data-response]')].map((option) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = option.textContent;
      button.setAttribute('aria-pressed', 'false');
      button.addEventListener('click', () => {
        buttons.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
        feedback.textContent = option.dataset.response;
        reveal.hidden = false;
      });
      option.replaceWith(button);
      return button;
    });
  }
  choices(exercise.querySelector('[data-excerpts]'), policy);
  choices(policy, results);
});
