(()=>{
const q=s=>document.querySelector('.xr '+s);
const reveal=q('.reveal');
if(!location.hash)reveal.open=false;
q('.pick').hidden=false;
const replies=[
'The interface change gives us a reason someone might believe the rumour. We haven’t seen anything connecting that change to the person who made the image.',
'A rival might gain customers. To connect it to the story, I’d want something like a message asking someone to circulate the screenshot.',
'That’s as far as these three records take us. We know what Google denied. We still need a source for the image itself.'
];
const buttons=[...q('.pick').children];
buttons.forEach((button,i)=>button.addEventListener('click',()=>{
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  q('.feedback').textContent=replies[i];
}));
})();
