;(() => {
  const exercise = document.querySelector('.gd-exercise');
  if (!exercise) return;
  const clips = [...exercise.querySelectorAll('.gd-clip')];
  const back = exercise.querySelector('[data-gd-prev]');
  const next = exercise.querySelector('[data-gd-next]');
  const synth = window.speechSynthesis;
  let current = 0;
  let speaking = false;

  function show(index) {
    if (speaking) synth.cancel();
    current = index;
    clips.forEach((clip, i) => { clip.hidden = i !== current; });
    back.disabled = current === 0;
    next.textContent = current === clips.length - 1 ? 'First clip ↺' : 'Next clip →';
  }

  for (const clip of clips) {
    const result = clip.querySelector('[data-gd-result]');
    const buttons = clip.querySelectorAll('[data-gd-answer]');
    for (const button of buttons) {
      button.addEventListener('click', () => {
        buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        result.open = true;
        result.querySelector('[role=status]').textContent = button.dataset.gdAnswer === result.dataset.choice
          ? 'Your judgment matches the recorded answer.'
          : 'You chose “' + button.textContent + '”. Compare that with the recorded answer below.';
        if (result.getBoundingClientRect().bottom > innerHeight) {
          clip.querySelector('.gd-choices').scrollIntoView({ block: 'start' });
        }
      });
    }
    clip.querySelector('.gd-choices').hidden = false;

    if (synth && window.SpeechSynthesisUtterance) {
      const play = clip.querySelector('[data-gd-voice]');
      play.hidden = false;
      play.addEventListener('click', () => {
        if (speaking) synth.cancel();
        const message = new SpeechSynthesisUtterance(clip.querySelector('.gd-quote').textContent.slice(1, -1));
        message.lang = 'en-US';
        message.onstart = () => { speaking = true; };
        message.onend = message.onerror = () => { speaking = false; };
        synth.speak(message);
      });
    }
  }
  function move(index) {
    show(index);
    clips[index].querySelector('.gd-bar').focus({ preventScroll: true });
    exercise.scrollIntoView({ block: 'start' });
  }
  back.addEventListener('click', () => move(current - 1));
  next.addEventListener('click', () => move((current + 1) % clips.length));
  show(0);
  exercise.querySelector('.gd-nav').hidden = false;
})();
