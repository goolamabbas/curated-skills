// Keep bookmarks to the original specialist guide working.
if (lessonData.oldIds.includes(location.hash.slice(1)) && !document.getElementById(location.hash.slice(1))) {
  location.replace('earlier.html' + location.hash)
}
const assets={"still": "lesson/still.jpg", "blue": "lesson/blue.mp4", "red": "lesson/red.mp4", "overlap": "lesson/overlap.mp4", "silent": "lesson/silent.mp4"};
const $=s=>document.querySelector(s),blue='“Put the blue mug down before the red mug.”',red='“Put the red mug down before the blue mug.”'
const pages=[
['Video 1 · The last frame','Which mug went down first?','Start with the last frame of the first AI-generated clip. Read the narrator’s words below the picture. You’ll see the full clip next.','still','From this photograph alone, can you tell which mug was put down first?',['The blue mug','The red mug','I can’t tell'],2,'Both mugs are already on the table. The narrator asked for blue first, but this photograph can’t tell us what happened first. We paired this still image with the narration. Both models we tried, Gemini Decision 2 and a general-purpose model called Gemini 3.5 Flash-Lite, said they couldn’t tell either.','Watch the full video'],
['Video 1 · The whole sequence','Did they follow the instruction?','Play the five-second video with sound. Watch for the moment each mug comes to rest on the table.','blue','The narrator asked for blue first. Did the person do that?',['Yes, blue went down first','No, red went down first','I can’t tell'],1,'The red mug was resting on the table while the blue mug was still in the air. The person did the opposite of what the narrator asked.','Change just the narration'],
['Video 1 · A different instruction','Same pictures. A different request.','Play it again. We kept every frame and replaced the soundtrack. This time the narrator asks for the red mug first.','red','Does the very same demonstration now follow the instruction?',['Yes, red went down first','No, blue went down first','I can’t tell'],0,'The red mug still went down first. This time that’s exactly what the narrator asked for. The verdict changes even though the pictures stayed the same.','See what the models reported'],
['Video 1 · Two soundtracks','Can the soundtrack change what a model sees?','You’ve just watched the same video twice. The red mug landed first both times. Would the models report the same colour for both soundtracks?','blue'],
['Video 2 · A closer call','Now both hands are moving.','In the first video, one mug sat alone for a moment. In this new video, both mugs are moving at once. The narrator wants red first. Watch the bottoms of the mugs.','overlap','Which mug comes to rest on the table first?',['Red','Blue','They land together','I can’t tell'],0,'In our reading, the red mug rests while the blue one is still descending. You can replay it at half speed. Two AI reviewers independently picked red from silent frames. It’s a close call. Would you agree?','Check Gemini’s three answers'],
['Video 2 · Your verdict','Did the person follow the instruction?','The narrator asked for red first. Our two AI reviewers judged that red landed first. We sent Gemini Decision 2 this video with the sound on and asked all three questions together. Each of the three times we tried it, we got the same answers.','overlap','What’s your verdict?',['Yes, the person followed the instruction','No, the person got the order wrong','I’m unsure'],0,'','What if your app already has the script?'],
['Video 2 · The silent replay','What if your app already has the script?','Suppose you chose “red first” in your app before it generated the voiceover. The app saved that choice. To check the action against your plan, it now needs just one piece of information from the video.','silent']
]
let step=0,picks={},media
function caption(v,key){
 const silent=key==='silent',isBlue=key==='blue'
 const track=document.createElement('track')
 track.kind='captions';track.label='English';track.srclang='en'
 const line=silent?'[Silent video]':(isBlue?blue:red).slice(1,-1)
 const times=silent?'00:00:00.000 --> 00:00:05.000':'00:00:00.300 --> '+(isBlue?'00:00:03.095':'00:00:04.166')
 track.src=URL.createObjectURL(new Blob(['WEBVTT\n\n'+times+'\n'+line+'\n\n'],{type:'text/vtt'}))
 v.appendChild(track)
}
function video(key){
 media=key
 let still=key==='still',silent=key==='silent'
 $('#screen').innerHTML=still?'<img alt="A blue mug and a red mug resting on a wooden table." src="'+assets.still+'">':'<video controls playsinline preload="auto" aria-label="Two mugs being placed on the table"></video><button id="play" aria-label="Play video">▶</button>'
 $('#cap').textContent=still?'The narrator’s instruction':silent?'The instruction saved in your app · Silent replay':'What the narrator says'
 $('blockquote').textContent=still||key==='blue'?blue:red
 $('#tools').innerHTML=''
 if(still)return
 const v=$('#screen video'),btn=$('#play');v.src=assets[key];caption(v,key);btn.onclick=()=>v.play();v.onplay=()=>btn.hidden=true
 if(step===3){
 $('#tools').innerHTML='<button id="bb">Blue-first narration</button><button id="rr">Red-first narration</button>'
 for(const [id,k] of [['#bb','blue'],['#rr','red']]){
 $(id).setAttribute('aria-pressed',k===key)
 $(id).onclick=()=>{video(k);$('video').play()}
 }
 }else if(step>=4){
 $('#tools').innerHTML='<button id="slow">Replay at half speed</button><button id="fast">Normal speed</button>'
 $('#slow').onclick=()=>{v.currentTime=0;v.playbackRate=.5;v.play()}
 $('#fast').onclick=()=>{v.currentTime=0;v.playbackRate=1;v.play()}
 }
}
const line=(q,a)=>'<div class="line">'+q+'<b>'+a+'</b></div>'
const next=l=>'<button class="next">'+l+' →</button>'
function answer(i){
 const p=pages[step];picks[step]=i
 document.querySelectorAll('.answer').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 if(step===5){
 $('#feedback').innerHTML=`<strong>${i===0?'We agree. We’d say yes.':'We’d say yes, although the landing is close.'}</strong>
 <p>Both reviewers saw red land first, as the narrator asked. Against that reference, Decision 2’s “no” was a mistake.</p><p>If your app used Gemini’s “no”, it would flag the lesson. If it compared the two colours, it would let the lesson through. Why do those rules disagree?</p>
 <p>Red was the most likely single answer, but the model also gave weight to the mugs landing together or blue landing first. Either would break the instruction. We’ll look at the numbers in Build.</p>
 <p><b>I’d send this clip to a person.</b> If the app already has the script, it can ask a simpler question. It still needs a way to handle a close call.</p>`
 }else{
 $('#feedback').innerHTML='<b>'+(i===p[6]?'That’s what we concluded too.':'Here’s how we read it.')+'</b><p>'+p[7]+'</p>'
 }
 $('#advance').innerHTML=next(p[8])
 if(step===5 && document.activeElement?.classList.contains('answer'))$('#feedback').scrollIntoView({block:'nearest'})
 $('.next').onclick=()=>go(step+1)
}
function go(n){
 step=n;const p=pages[n]
 $('#step').textContent='Watch · '+(n+1)+' / 7   ·   '+p[0]
 $('#track').innerHTML=pages.map((_,j)=>'<i class="'+(j<=n?'on':'')+'"></i>').join('')
 $('#scene').textContent=p[1];$('#intro').textContent=p[2]
 const layout=$('.layout')
 $('#comparison')?.remove()
 layout.style.display=n===3?'none':''
 if(n!==3)video(p[3])
 else $('#screen').replaceChildren()
 $('#jump').hidden=n===6;$('#back').disabled=n===0
 const card=$('#card')
 if(n===3){
 card.replaceChildren()
 layout.insertAdjacentHTML('afterend',`<section id="comparison">
 <div id="pair">${[blue,red].map((quote,i)=>`<figure><video controls playsinline preload="auto" aria-label="Replay version ${i?'B':'A'}"></video><figcaption><small>Version ${i?'B':'A'} · The narrator says</small><blockquote>${quote}</blockquote></figcaption></figure>`).join('')}</div>
 <aside id="setup"><small>What we sent to each model</small>
 <p>We sent Gemini Decision 2 the full video with soundtrack A. In a separate request, we sent it the same video with soundtrack B. We did the same with Gemini 3.5 Flash-Lite.</p>
 <strong>Each request included all three questions together.</strong>
 <ol><li>Which mug did the person put down first?</li><li>Which mug did the narrator ask them to put down first?</li><li>Did the person follow the instruction?</li></ol>
 <details><summary>See how the models answered the first question</summary>
 <h2>Which mug did the person put down first?</h2>
 <p>To see whether the answers stayed the same, we tested each version three times with each model. Every time, we included the full video, its soundtrack and all three questions.</p>
 ${line('Version A · The narrator asked for blue first','Decision 2 said red all three times. Flash-Lite said blue twice and red once.')}
 ${line('Version B · The narrator asked for red first','Both models said red all three times.')}
 <div class="callout"><strong>What I found interesting</strong>
 <p>Both models heard “blue first” in version A. Twice, Flash-Lite also said it <em>saw</em> blue land first. Did the words sway its answer? Possibly. The voice and pacing changed too, so we can’t pin this on the words alone.</p>
 <p>Decision 2 kept the two apart every time on this clip. It heard “blue first”, saw red land first and said the person hadn’t followed the instruction. If your app relied on that last answer, it would flag the video for review. Flash-Lite would have let it through twice.</p>
 <p>We chose these two clips after seeing the results. Across all twelve scenes, changing the soundtrack changed Decision 2’s answer about which mug landed first in three scenes. Both models used the same answer options. We asked Flash-Lite to write its answers as JSON. Decision 2 returned a probability for each option. Watch what happens when the model has a harder time choosing.</p></div>
 ${next('Try a second video')}</details></aside></section>`)
 const clips=[...document.querySelectorAll('#pair video')]
 clips.forEach((v,i)=>{v.src=assets[i?'red':'blue'];caption(v,i?'red':'blue');v.onplay=()=>clips[1-i].pause()})
 $('#setup details').ontoggle=e=>{if(e.target.open)e.target.scrollIntoView({block:'start'})}

 }else if(n===6){
 card.innerHTML=`<small>How I’d build it</small>
 <h2>Which mug landed first?</h2>
 <p>I’d send Decision 2 the silent clip with that one question. It could answer <strong>red</strong>, <strong>blue</strong>, <strong>both together</strong> or <strong>can’t tell</strong>.</p>
 ${line('What did you ask for when you made the lesson?','Red first.')}
 ${line('What if the model picks red by a narrow margin?','The colours match, but I’d still ask someone to check the clip.')}
 <p>If the answer is blue or both together, the demonstration needs another look. If the model can’t tell, a person watches the clip.</p>
 <div class="callout"><strong>What we actually tested</strong><p>We removed the sound and kept all three questions so only the audio changed. Red led again, this time with only 43.1%. Removing the sound didn’t settle this close call. We haven’t tested the shorter request on its own.</p></div>
 <details><summary>What happened on all 12 silent videos?</summary>
 <p>We ran each silent video once and looked only at the answer about which mug landed first. Decision 2 agreed with both AI reviewers on 12 of 12 clips and Flash-Lite on 11. I’d test the single question on fresh footage before automating approvals.</p></details>
 <p>A saved script can tell you what the teacher planned. To check the words she actually said, you need the sound.</p>
 <a href="#dev">Build the check with the recorded answers ↓</a>`
 }else{
 let before=''
 if(n===5){
 before='<small>Gemini Decision 2</small>'+line('Which mug did the person put down first?','Red.')+line('Which mug did the narrator ask them to put down first?','Red.')+line('Did the person follow the instruction?','No.')
 }
 card.innerHTML=before+'<h2>'+p[4]+'</h2>'+p[5].map(a=>'<button class="answer">'+a+'</button>').join('')+'<div id="feedback" aria-live="polite"></div><div id="advance"></div>'
 document.querySelectorAll('.answer').forEach((b,i)=>b.onclick=()=>answer(i))
 if(n in picks)answer(picks[n])
 }
 if($('.next'))$('.next').onclick=()=>{if(n===6)picks={};go((n+1)%7)}
 if(n||picks[0]!==undefined||document.activeElement?.tagName==='BUTTON'){$('#scene').focus({preventScroll:true});$('#try').scrollIntoView()}
}
$('#back').onclick=()=>go(step-1);$('#reset').onclick=()=>{picks={};go(0)};go(location.hash==='#question-6'?5:location.hash==='#question-4'?3:0)
function select(group,i,output,options){
 document.querySelectorAll(group).forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
 $(output).textContent=options[i]
}
document.querySelectorAll('[data-rule]').forEach((btn,i)=>btn.onclick=()=>select('[data-rule]',i,'#action',[
 'Review. Decision 2’s verdict was “no”, so the app flags the clip.',
 'Approve. Decision 2 chose red for both the landing and the spoken instruction. This rule ignores the model’s final verdict.',
 'Review. Comparing the colours gives “yes”, but Decision 2’s verdict was “no”. Show the teacher the clip and both conclusions.']))
$('[data-rule]').click()
document.querySelectorAll('.tiles button').forEach((btn,i)=>btn.onclick=()=>select('.tiles button',i,'#game',[
 'You tapped the large red star. The game accepts your tap. Try the other red star. Would that answer be fair too?',
 'You tapped the blue moon. The recording says “Tap the red star.” Try a red star.',
 'You tapped the small red star. The game rejects it. Only the first tile was marked correct, even though both stars fit the instruction.',
 'You tapped the yellow sun. The recording says “Tap the red star.” Try a red star.']))
document.querySelectorAll('.sample button').forEach(b=>b.onclick=async()=>{
 const block=b.closest('.sample').querySelector('code')
 try{await navigator.clipboard.writeText(block.textContent);b.textContent='Copied'}
 catch{window.getSelection().selectAllChildren(block);b.textContent='Selected'}
 setTimeout(()=>b.textContent='Copy',1600)
})
caption($('#again'),'overlap')
document.addEventListener('play',e=>document.querySelectorAll('video,audio').forEach(m=>{if(e.target!==m)m.pause()}),true)
document.querySelectorAll('[data-call]').forEach((b,i)=>b.onclick=()=>select('[data-call]',i,'#queue',['A needs an invoice copy. B is locked out before a client demo. I’d call B first.','I’d call B too. A needs a copy of an invoice, but B cannot get into the account before a demo.']))

document.querySelectorAll('[data-sort]').forEach((button,i)=>button.onclick=()=>{
 const list=document.querySelector('#inbox');
 const messages=Array.from(list.children);
 messages.sort((a,b)=>i?Number(b.dataset.urgency)-Number(a.dataset.urgency):a.textContent.localeCompare(b.textContent));
 list.append(...messages);
 select('[data-sort]',i,'#sorted',['The inbox shows A first. Both recordings are still available above.','B moves ahead of A because 1.86 is higher than 0.10. The app used the saved scores.']);
});
document.querySelector('a[href="#methods"]').onclick=()=>document.getElementById('methods').open=true; if(['#dev','#apps','#try'].includes(location.hash))$(location.hash).scrollIntoView()


;(()=>{
const {questions,recorded}=lessonData;
const el=id=>document.getElementById(id), body={model:'gemini-decision-2',input:[{type:'video',mime_type:'video/mp4',resolution:'low',data:'[MP4 with sound · shortened]'}],questions};
const pretty=o=>JSON.stringify(o,null,2);
el('pjRaw').parentElement.ontoggle=async e=>{
 const panel=e.target
 if(!panel.open){el('pjRaw').textContent='';return}
 try{
   const res=await fetch(el('pjReq').href)
   if(!res.ok)throw Error()
   const text=await res.text()
   if(panel.open)el('pjRaw').textContent=text
 }catch{el('pjRaw').textContent='Could not load the full video request. Try the JSON download above.'}
}
const buttons=[...document.querySelectorAll('#pairJson button')];
function draw(id,obj){
const box=el(id);box.textContent='';
for(const part of pretty(obj).split(/("(?:order|speech|match)")/g)){
if(['"order"','"speech"','"match"'].includes(part)){const m=document.createElement('mark');m.textContent=part;box.append(m)}else box.append(part)
}}
function show(i){
buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
const key=['','order','speech','match'][i];
el('pjNote').textContent=key?'Showing just '+key+' from the same request and reply. Choose “All three” to see the video input and all the questions.':'All three questions went together. Only the video data is shortened here. Open the full request below to see every byte encoded as text.';
draw('pjIn',key?{questions:{[key]:questions[key]}}:{...body,input:[{...body.input[0],data:'[MP4 with sound · shortened]'}]});
draw('pjOut',key?{answers:{[key]:recorded.answers[key]}}:{answers:Object.fromEntries(Object.keys(questions).map(k=>[k,recorded.answers[k]]))})
}
buttons.forEach((b,i)=>b.onclick=()=>show(i));show(0)
})()
