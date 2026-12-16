;(() => {
  const game = document.querySelector('.gd-game');
  if (!game) return;
  const tiles = game.querySelector('.gd-tiles');
  const live = game.querySelector('.gd-live');
  tiles.hidden = false;
  live.textContent = 'Tap a tile. The lesson accepts only one.';
  const messages = [
    '“Correct!” You picked the star in the answer key. Try the smaller one.',
    '“Try again.” You picked the moon. Try each of the red stars.',
    '“Try again.” You tapped a red star. The lesson only accepts the first tile.',
    '“Try again.” You picked the sun. Try each of the red stars.'
  ];
  const buttons = [...tiles.querySelectorAll('button')];
  buttons.forEach((button, i) => button.addEventListener('click', () => {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    live.textContent = messages[i];
    if (i === 2) game.querySelector('details').open = true;
  }));
  const play = game.querySelector('[data-gd-play]');
  play.hidden = false;
  const audio = new Audio('assets/a0.wav');
  play.addEventListener('click', () => {
    audio.currentTime = 0;
    audio.play().catch(() => {live.textContent = 'The recording says “Tap the red star.” Choose a tile below.';});
  });
})();

;(() => {
  const panel = document.querySelector('.gd-explore');
  if (!panel) return;
  const lookup = JSON.parse(panel.dataset.records);
  const speaker = panel.querySelector('[data-speaker]');
  function nextStep(answer) {
    switch (answer?.choice) {
      case 'one':  return 'Check the answer key';
      case 'many': return 'Review duplicate answers';
      case 'none': return 'Review missing answer';
      default:     return 'Check the files and retry manually';
    }
  }
  const pictures = [[0, 1, 0, 2], [2, 0, 3, 1], [1, 3, 2, 3], [3, 2, 1, 1], [4, 0, 7, 1], [6, 2, 2, 5], [3, 7, 4, 5], [7, 6, 5, 4]];
  const names = ['red star','blue moon','yellow sun','green heart','red moon','blue sun','yellow heart','green star'];
  const pic = panel.querySelector('[data-pic]'), voice = panel.querySelector('[data-voice]');
  const result = panel.querySelector('.gx-result'), board = panel.querySelector('[data-board]');
  const audio = new Audio();
  const words = {one:'One',many:'More than one',none:'None',unknown:'Can’t tell'};
  pictures.forEach((row,i)=>pic.add(new Option('Picture '+(i+1),i)));
  names.slice(0,4).forEach((name,i)=>voice.add(new Option('Tap the '+name,i)));
  pic.value='7';
  const choices = panel.querySelectorAll('[data-pick-count]');
  const load = () => {
    board.src = 'assets/b'+pic.value+'.png';
    board.alt = 'From left to right, '+pictures[pic.value].map(i=>names[i]).join(', ')+'.';
    audio.pause();
    audio.src = 'assets/'+speaker.value+voice.value+'.wav';
    for (const button of choices) button.setAttribute('aria-pressed','false');
    result.replaceChildren();
  };
  panel.querySelectorAll('[hidden]').forEach(el=>el.hidden=false);
  pic.onchange=voice.onchange=speaker.onchange=load;
  load();
  panel.querySelector('[data-hear]').onclick=()=>{
    audio.currentTime=0;
    audio.play().catch(()=>{result.textContent='Audio unavailable. The spoken words are shown in the recording menu.';});
  };
  panel.addEventListener('toggle',()=>{if(!panel.open) audio.pause();});
  for (const button of choices) button.onclick=()=>{
    for(const b of choices)b.setAttribute('aria-pressed',String(b===button));
    const r=lookup[speaker.value][pic.value+'-'+voice.value];
    result.replaceChildren();
    for (const [label,value] of [['You',button.dataset.pickCount],['Our count',r.key],['Decision 2 with audio',r.decision],['Decision 2 with script',r.script],['3.5 Flash-Lite with audio',r.flash]]) {
      const line=document.createElement('div'), answer=document.createElement('b');
      answer.textContent=words[value];
      line.append(label,answer);
      if(value!==r.key)line.className='gx-diff';
      result.append(line);
    }
    const step = document.createElement('p');
    step.textContent = 'Next step with Decision 2 audio · ' + nextStep({choice:r.decision});
    result.append(step);
  };
})();

(() => {
  const films = document.querySelector('.demo-films');
  if (!films) return;
  const picker = document.createElement('div');
  picker.className = 'demo-switch';
  picker.setAttribute('role','group');
  picker.setAttribute('aria-label','Choose a recording');
  const clips = [...films.querySelectorAll('section')];
  clips.forEach((clip,i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = clip.querySelector('h3').textContent;
    clip.id = 'demo-film-'+i;
    button.setAttribute('aria-controls',clip.id);
    button.setAttribute('aria-pressed',String(i===0));
    clip.hidden = i!==0;
    button.onclick = () => {
      clips.forEach((other,j) => {
        if (i!==j) other.querySelector('video').pause();
        other.hidden = i!==j;
        picker.children[j].setAttribute('aria-pressed',String(i===j));
      });
    };
    picker.append(button);
  });
  films.before(picker);
})();
