# Gemini Decisions

You’re building a listening game. A child says, “I tapped the red star and it said I was wrong.” Try her lesson.

<span id="why-gemini-decision-1-stands-out"></span>
<span id="would-you-flag-this-slide"></span>
<span id="does-the-chart-back-up-the-speaker"></span>

<!-- gemini-start -->

![Two red stars, a blue moon and a yellow sun](assets/b0.png)

“Tap the red star.” The game accepts only the first tile. The third works just as well.

<!-- gemini-end -->

The game accepts only the first star. Both stars fit the instruction. Gemini never saw which tile you tapped. We gave it a different job. **Could it spot the problem before a child plays the lesson?**

<span id="what-is-a-decision-model"></span>

## How would you check hundreds of lessons?

Each imported lesson arrives as a picture, a recording and the number of the tile the game accepts. You have no list of what’s drawn on each tile.

A decision model takes evidence and scores answers you define. Gemini can look at the tiles and listen to the instruction without anyone first describing the picture or transcribing the audio. We gave [Gemini Decision 2](https://aistudio.google.com/docs/models/gemini-decision-2) the image and the audio in one request. We asked how many tiles matched. The choices were *one*, *more than one*, *none* and *can’t tell*.

We kept the picture with two stars and changed the recording to **“Tap the yellow sun.”** Gemini chose *one*. Only one tile matches. You’d still need to check that the game accepts the sun.

## Would you let this lesson through?

We paired the original recording with a different picture. **“Tap the red star.”**

![From left to right, a green star, a yellow heart, a blue sun and a red moon](assets/b7.png)

There’s a star. There’s something red. There’s no red star.

We recorded “Tap the red star” in two synthetic voices. Listen to both. Would you give the child a different answer?

<div class="gd-takes">
<label>Google Kore · Gemini chose “none” (98.8%)<audio controls preload="none" src="assets/a0.wav" aria-label="Kore saying Tap the red star"></audio></label>
<label>eSpeak NG · Gemini chose “one” (96.2%)<audio controls preload="none" src="assets/alt0.wav" aria-label="eSpeak saying Tap the red star"></audio></label>
</div>

Suppose your app lets a lesson through when Gemini finds exactly one answer. **The same impossible puzzle would reach a child with the second recording.** Even if you reviewed every score below 95%, you’d miss it.

We sent the picture with the written instruction instead. Gemini chose *none* (98.8%). We can’t tell which feature of the recordings mattered. We can see why it’s worth testing the recordings your app actually plays.

If the script says “sun” and the narrator says “star”, which version should you check?

The recording is what reaches the child. Sometimes [even a perfect transcript leaves out the deciding clue](#what-can-a-perfect-transcript-leave-out).

## How does a judgment reach the editor?

Go back to the first picture, the one with two red stars. Here’s how to build that check. These are pieces of one JavaScript program. [Run the complete example](#your-first-request-and-response) when you’re ready.

### Give Gemini the same evidence the child gets

The app reads two files. The `data` function in the full example converts each file’s bytes to text using Base64, so the original image and sound can travel inside a JSON request. It doesn’t describe the drawing or turn speech into words.

```js
const input = [
  { type: 'image', mime_type: 'image/png', data: data('tiles.png') },
  { type: 'audio', mime_type: 'audio/wav', data: data('voice.wav') }
];
```

We left out the answer key. We wanted to know how many tiles a child could reasonably tap, even if the game’s author had picked the wrong one.

### Tell the model what to judge

“Tap the red star” is the instruction **for the child**. The model has a different instruction. Count the tiles that fit those words.

The field called `instructions` sets that task. We tell Gemini to ignore size because the child was never asked for the bigger star. The `criteria` tell Gemini what each answer means. Here’s the question we used.

```js
const tiles = {
  type: 'choice',
  instructions: [
    'How many separate tiles in the picture match the spoken or written instruction?',
    'Count every matching tile, regardless of size.',
    'Use only supplied evidence.',
    'If the picture or the instruction is missing, choose unknown.'
  ].join(' '),
  criteria: {
    one: 'Exactly one tile matches.',
    many: 'At least two tiles match.',
    none: 'The picture and instruction are present and no tile matches.',
    unknown: 'The picture or instruction is absent or unclear.'
  }
};
```

The `.join(' ')` just combines the four sentences into one instruction.

Why bother with both `none` and `unknown`? A clear picture with no red star needs a new drawing or a different recording. A picture that failed to load needs someone to recover the file. Your app can catch that second problem before the call.

### Read the answer

The app sends the following object to Google’s `/v1beta/decisions` endpoint. We named our question `tiles` so the app can find its answer under the same name.

```js
const request = {
  model: 'gemini-decision-2',
  input,
  questions: { tiles }
};
```

Here’s what came back under `answers.tiles` for the two stars with the Kore recording, rounded to four decimal places.

```json
{
  "type": "choice",
  "choice": "many",
  "confidence": 0.9869,
  "probabilities": {
    "one": 0.0099,
    "many": 0.9869,
    "none": 0.0020,
    "unknown": 0.0012
  }
}
```

For a choice, `confidence` is the score of the winning answer. It tells you how strongly the model favoured *many*. You can’t use it to predict how often children will get this lesson wrong.

### Decide what the editor sees

The model has finished its job. Here’s the rule we wrote for the app. You could change it without changing the model or calling it again.

```js
function nextStep(answer) {
  switch (answer?.choice) {
    case 'one':  return 'Check the answer key';
    case 'many': return 'Review duplicate answers';
    case 'none': return 'Review missing answer';
    default:     return 'Check the files and retry manually';
  }
}
```

<div class="gd-ticket">
<small>Example editor inbox · Lesson 1</small>
<strong>Review duplicate answers</strong>
<span>“Tap the red star.” · The game accepts tile 1.</span>
<img src="assets/b0.png" alt="Both tile one and tile three show a red star." width="800" height="215">
</div>

The model supplied *many*. Our app supplied the message and the stored key. An editor can now see the two stars and change the recording to “Tap the larger red star.” We’d check the revised lesson again before releasing it.

<span id="would-a-regular-llm-do-as-well"></span>

## How many broken lessons got through?

We paired eight pictures with four instructions each. The recordings asked for a red star, a blue moon, a yellow sun or a green heart. We counted **19 broken lessons** before calling either model. Four had two answers. Fifteen had none. The other 13 had exactly one. We counted those as valid puzzles. We didn’t test the stored keys.

We tested Gemini Decision 2 and a general language model, Gemini 3.5 Flash-Lite. We applied the rule above to both. Pass a lesson to the next check if the model picks *one*. Send everything else to an editor.

| What the model received | Broken lessons missed | Valid puzzles flagged |
| --- | ---: | ---: |
| Decision 2 · Kore | 0 of 19 | 0 of 13 |
| Flash-Lite · Kore | 0 of 19 | 0 of 13 |
| Decision 2 · eSpeak | 9 of 19 | 2 of 13 |
| Flash-Lite · eSpeak | 1 of 19 | 1 of 13 |
| Decision 2 · written script | 0 of 19 | 0 of 13 |

If we’d tested only Kore, we might have trusted either model with all our lessons. **With eSpeak, Decision 2 let nearly half the broken lessons through.** We used the same pictures, words and questions. Duration, pace and pronunciation can all vary between recordings. We ran each combination once, so we can’t isolate the cause or predict what happens with another voice.

<details class="gd-explore">
<summary>Try all 32 lessons with the recordings we tested</summary>
<p>Pick a picture and a recording. Decide how many tiles match, then compare the recorded answers. The last line shows where our rule would send the lesson using Decision 2 with audio. Nothing is sent to a model here.</p>
<div class="gx-controls" hidden>
<label>Picture<select data-pic></select></label>
<label>Words<select data-voice></select></label>
<label>Voice<select data-speaker><option value="a">Google Kore</option><option value="alt">eSpeak NG</option></select></label>
<button type="button" data-hear>Listen</button>
</div>
<img data-board src="assets/b7.png" width="800" height="215" alt="A green star, yellow heart, blue sun and red moon.">
<div class="gx-pick" hidden><strong>How many tiles match?</strong>
<button type="button" data-pick-count="none">None</button>
<button type="button" data-pick-count="one">One</button>
<button type="button" data-pick-count="many">More than one</button></div>
<div role="status" class="gx-result" aria-atomic="true">This exercise needs JavaScript. The results above work without it.</div>
</details>

### What if we asked about each tile?

Go back to the green star and red moon. With the eSpeak recording, Gemini said one tile matched “Tap the red star”. We sent the same picture and recording again. This time we asked four questions in one request, one per tile. Does this tile match **both** the shape and the colour in the recording? Gemini answered no four times. That would catch this broken lesson.

Across the 32 eSpeak pairs, counting the yes answers in code cut the number of broken lessons missed from nine to five. Four valid lessons went to review, up from two. The editor would see 18 lessons instead of 12. That’s six extra reviews to catch four more broken lessons.

With Kore, both ways of asking matched our counts on all 32 pairs. We developed the four questions after seeing earlier mistakes. We also changed the wording and answer choices. I’d test them on fresh lessons before relying on them.

<details>
<summary>See how to ask four questions in one request</summary>

We sent the same whole picture and recording. We identified each tile by its position from the left. Here’s how we built the four questions and counted the answers.

```js
const positions = ['first', 'second', 'third', 'fourth'];
const questions = {};
positions.forEach((word, i) => {
  questions['tile' + (i + 1)] = {
    type: 'choice',
    instructions: [
      'Does the ' + word + ' white tile from the LEFT match the spoken instruction?',
      'Check this tile alone.',
      'BOTH its color and its shape must match, regardless of size.'
    ].join(' '),
    criteria: {
      yes: 'Both the color and the shape on this tile match.',
      no: 'The color or the shape or both differ.'
    }
  };
});
const request = { model: 'gemini-decision-2', input, questions };

function countMatches(answers) {
  const votes = Object.keys(questions).map(id => answers?.[id]?.choice);
  if (votes.some(v => v !== 'yes' && v !== 'no')) return 'unknown';
  const count = votes.filter(v => v === 'yes').length;
  return count === 0 ? 'none' : count === 1 ? 'one' : 'many';
}
```

Pass the response’s `answers` to `countMatches`. For the opening picture, Gemini said yes to tiles 1 and 3. Our code returned `many`. This version assumes four tiles in a single row.

</details>

<details>
<summary>Compare time, cost and the exact questions</summary>

On 17 December 2026 we called Google’s APIs directly. We alternated which model went first for each picture and recording. Both got identical PNG and WAV files, the same instructions and the same choices. Decision 2 returned probabilities. Gemini 3.5 Flash-Lite used minimal thinking and returned one choice in JSON.

| Check with picture | Median wait | Cost for 32 |
| --- | ---: | ---: |
| Decision 2 · Kore | 0.60 s | $0.00421 |
| Flash-Lite · Kore | 1.44 s | $0.01275 |
| Decision 2 · eSpeak | 0.59 s | $0.00410 |
| Flash-Lite · eSpeak | 1.46 s | $0.01246 |
| Decision 2 · script with the Kore set | 0.64 s | $0.00397 |
| Decision 2 · four tile questions with eSpeak | 0.58 s | $0.00484 |

On the eSpeak set, switching from Flash-Lite to the single audio question with Decision 2 saved less than one US cent across 32 lessons and let eight more broken lessons through.

Each comparison ran sequentially while other studies ran in parallel. Timing includes network time through reading and parsing the response.

Costs use reported token counts and [Google’s standard prices](https://aistudio.google.com/docs/pricing) per million tokens. Decision 2 cost $0.10 for input with zero generated tokens. Flash-Lite cost $0.30 for input and $2.50 for output. These estimates exclude creating transcripts and reviewing lessons.

We used the original scripts. We didn’t test automatic transcription. The audio files here are the ones we tested. The synthetic voices are Google’s Kore (Gemini 2.5 Flash TTS via OpenRouter, also used for the podcast and video examples) and eSpeak NG (US English). We generated the recordings once. Playing them makes no model calls.

[Inspect the eSpeak run](assets/alternate.json). Its audio files a0 through a3 are [red star](assets/alt0.wav), [blue moon](assets/alt1.wav), [yellow sun](assets/alt2.wav) and [green heart](assets/alt3.wav).

[Inspect the Kore questions, answers, timings and usage](assets/results.json). In the raw data, the eight pictures are numbered [0](assets/b0.png), [1](assets/b1.png), [2](assets/b2.png), [3](assets/b3.png), [4](assets/b4.png), [5](assets/b5.png), [6](assets/b6.png) and [7](assets/b7.png). The menu starts at 1. Picture 1 is file 0 and Picture 8 is file 7.

</details>

<span id="what-happens-when-evidence-is-missing"></span>

## Where would it fit in your app?

Start at import, before the lesson reaches a child. If the file already lists each tile’s colour and shape and the intended target, **count the matches in code**. Check the answer key against the matching position.

If all you have is artwork and a recording, here’s where I’d start.

1. **Check the files.** Match the lesson and version. Stop if either file is missing or unreadable. When we deliberately sent each recording alone, Decision 2 answered *one* all four times. Those requests contained no picture.
2. **Ask how many tiles match.** Send zero, multiple and uncertain answers to an editor. Put the picture, playable recording and answer key together. Give the editor a way to flag a bad pairing, rewrite the instruction or replace the artwork.
3. **Check what slipped through.** Sample lessons that got *one* as well. Even an accurate count can’t tell you whether the stored key points to the right tile.

<details>
<summary id="your-first-request-and-response">Run the complete JavaScript example with the first lesson</summary>

Download [the first picture](assets/b0.png) as `tiles.png` and [the tested audio](assets/a0.wav) as `voice.wav`, or record “Tap the red star” yourself. Use synthetic speech or your own voice. You don’t need a child’s recording. Check [Google’s data terms](https://aistudio.google.com/docs/terms) first.

Save this as `check.mjs`. Set `GEMINI_API_KEY` in your environment and run `node check.mjs` with Node 22 from the folder containing both files. Keep the key on your computer or server, outside the browser. It sends both files to Google once and may incur a charge. Your results can differ.

```js
import { readFileSync } from 'node:fs';

const key = process.env.GEMINI_API_KEY;
if (!key) throw new Error('Set GEMINI_API_KEY first');
const data = file => {
  const bytes = readFileSync(file);
  if (!bytes.length) throw new Error(`Empty file: ${file}`);
  return bytes.toString('base64');
};
const input = [
  { type: 'image', mime_type: 'image/png', data: data('tiles.png') },
  { type: 'audio', mime_type: 'audio/wav', data: data('voice.wav') }
];

const tiles = {
  type: 'choice',
  instructions: [
    'How many separate tiles in the picture match the spoken or written instruction?',
    'Count every matching tile, regardless of size.',
    'Use only supplied evidence.',
    'If the picture or the instruction is missing, choose unknown.'
  ].join(' '),
  criteria: {
    one: 'Exactly one tile matches.',
    many: 'At least two tiles match.',
    none: 'The picture and instruction are present and no tile matches.',
    unknown: 'The picture or instruction is absent or unclear.'
  }
};

const request = {
  model: 'gemini-decision-2',
  input,
  questions: { tiles }
};

function nextStep(answer) {
  switch (answer?.choice) {
    case 'one':  return 'Check the answer key';
    case 'many': return 'Review duplicate answers';
    case 'none': return 'Review missing answer';
    default:     return 'Check the files and retry manually';
  }
}

const response = await fetch('https://generativelanguage.googleapis.com/v1beta/decisions', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
  signal: AbortSignal.timeout(30000),
  body: JSON.stringify(request)
});
if (!response.ok) throw new Error(`HTTP ${response.status} — review required`);
const answer = (await response.json()).answers?.tiles;
if (answer?.type !== 'choice' || !Object.hasOwn(tiles.criteria, answer.choice)) {
  throw new Error('Missing or unexpected answer — review required');
}
const scores = answer.probabilities;
const labels = Object.keys(tiles.criteria);
if (!scores || Object.keys(scores).length !== labels.length ||
    !labels.every(k => Number.isFinite(scores[k]) &&
       scores[k] >= 0 && scores[k] <= 1) ||
    Math.abs(Object.values(scores).reduce((x, y) => x + y, 0) - 1) > 0.001 ||
    scores[answer.choice] !== Math.max(...Object.values(scores))) {
  throw new Error('Unexpected probabilities — review required');
}
console.table(scores);
console.log(nextStep(answer));
```

Look for `Review duplicate answers` below the scores. The program prints a suggestion. It leaves the lesson untouched. In a working app, send failures and unexpected answers to review. [See request fields and limits](../../skills/gemini-decision/references/api-snapshot.md).

</details>

## What can a perfect transcript leave out?

Suppose you’re building a tool for a podcast editor. The producer has a house rule. One beep after a line means the take is fine. Two beeps mean “review this take before using it”. Silence is fine too.

Both takes below have the same word-for-word transcript. **“The last ferry leaves at nine.”** Which take would you put in the editor’s queue?

<div class="gd-takes">
<label>Take A<audio controls preload="none" src="assets/cue-00.wav" aria-label="Take A, the last ferry leaves at nine"></audio></label>
<label>Take B<audio controls preload="none" src="assets/cue-01.wav" aria-label="Take B, the last ferry leaves at nine"></audio></label>
</div>

Take A ends with one beep. Take B ends with two. Only **B** needs a second listen.

We gave the two models identical files, one take at a time. Decision 2 kept A and flagged B. Flash-Lite flagged both. The editor would hear the retake either way, but Flash-Lite would also send the good take back for review.

### What would the editor miss?

We made six endings for each of four spoken lines, including quieter beeps and a pair closer together. Twelve clips had the retake signal. Twelve didn’t. We sent any uncertain answer to the editor too.

| Check | Retakes missed | Extra clips to review |
| --- | ---: | ---: |
| Gemini Decision 2 | 1 of 12 | 0 of 12 |
| Gemini 3.5 Flash-Lite | 0 of 12 | 8 of 12 |
| Fixed tone detector | 0 of 12 | 3 of 12 |

Decision 2 would put 11 clips in the editor’s queue. It missed a quiet pair of beeps after “Lunch is included in the ticket price.” Flash-Lite would send 20 clips and catch every retake.

### Could ordinary code do this?

We made the beeps ourselves. We knew the frequency was 1,000 Hz and each beep lasted 160 milliseconds. Our program looked for that tone in short slices of the recording and counted each sustained burst once. The models got a description of the beeps. The detector had the advantage of knowing their exact frequency.

```python
beeps = beep_count(path)
if beeps >= 2:
    review.append(path)
```

The detector would send 15 clips. Why the three extra reviews? It counted an extra tone in every version of the ferry line, even [the recording with no added beeps](assets/cue-02.wav). Each of the three takes with a single beep ended up looking like a retake. I’d try checking just the part after speech ends if the studio can mark that boundary. I’d test again if the studio changed the signal or added background music. For a producer who says “let’s do that again” halfway through a sentence, I’d start with a different question. Does the speaker abandon this take or are they quoting someone? A frequency counter can’t interpret that.

<details>
<summary>Hear all 24 clips and see the exact comparison</summary>

We wrote down the answers and the detection rule before the calls. On 17 December 2026 we ran the two APIs in sequence on each clip. Each model went first on 12 clips. Each received the same WAV file, question and choices once per clip. Neither saw the file name or answer key. Flash-Lite used minimal thinking and returned a choice in JSON. Decision 2 also returned probabilities.

Both models picked *unknown* all four times we supplied the words alone. We explicitly instructed them to do that. The reason text alone can’t settle this case is simpler. The **same words** occur with every ending.

Here’s the question we sent to Decision 2. We used a single audio input and put this question under `questions.cue`. The app sent every answer except `keep` to review.

```json
{
  "type": "choice",
  "instructions": "A podcast editor uses two distinct electronic beeps after the spoken sentence as a retake marker. Listen for the beeps after speech. Use only the supplied evidence. If you only have text, choose unknown.",
  "criteria": {
    "mark": "Two distinct beeps follow the sentence.",
    "keep": "The recording contains zero or one beep after the sentence.",
    "unknown": "The sound is missing or too unclear to judge."
  }
}
```

Each row below gives the recording, then Decision 2’s answer and Flash-Lite’s answer. Both models chose either *keep* or *mark* for every audio clip.

<!-- cue-list -->

We measured the elapsed time from sending a prepared request to parsing the full response. For the 24 audio calls per model, Decision 2 took a median 0.73 seconds (0.43–1.10) and Flash-Lite 1.64 seconds (1.20–3.12). Estimated costs for those 24 calls were $0.00067 and $0.00204 at [Google’s standard prices](https://aistudio.google.com/docs/pricing). The detector runs locally.

[Inspect all 56 responses, file hashes and usage](assets/cues.json). These are short, clean synthetic recordings from one voice. We tested pre-cut clips. We haven’t measured what it takes to find the right parts of a long recording.

</details>

<details>
<summary>Run the tone detector locally in Python</summary>

Save the code below as `detector.py`. Download [Take A](assets/cue-00.wav) and [Take B](assets/cue-01.wav) into the same folder. With Python 3 installed, run `python3 detector.py cue-00.wav cue-01.wav`. No API key or extra packages are needed.

The detector measures the strength of the known tone in 20 millisecond windows across the entire file. It counts a beep when five consecutive windows cross the threshold. It needs a break below that threshold to count a second beep.

```python
# Python 3, standard library. Run python3 detector.py cue-00.wav cue-01.wav
import math, wave, array, sys

def beep_count(path):
    with wave.open(path, 'rb') as wav:
        if (wav.getnchannels(), wav.getsampwidth(), wav.getframerate()) != (1, 2, 24000):
            raise ValueError('Expected 24 kHz, 16-bit mono WAV')
        samples = array.array('h', wav.readframes(wav.getnframes()))
        if sys.byteorder != 'little':
            samples.byteswap()

    # 1 kHz means 24 samples per cycle. Compare both phases to catch
    # tones starting anywhere in a 20 ms (480 sample) window.
    window = 480
    sine = [math.sin(2*math.pi*i/24) for i in range(window)]
    cosine = [math.cos(2*math.pi*i/24) for i in range(window)]
    run = hits = 0
    for start in range(0, len(samples)-window+1, window):
        frame = samples[start:start+window]
        x = sum(a*b for a,b in zip(frame, sine))
        y = sum(a*b for a,b in zip(frame, cosine))
        amplitude = 2*math.hypot(x,y)/(window*32767)
        run = run+1 if amplitude > 0.025 else 0
        if run == 5:
            hits += 1
    return hits

if __name__ == '__main__':
    for path in sys.argv[1:]:
        n = beep_count(path)
        print(path, n, 'keep' if n < 2 else 'review')
```

</details>

## Would you publish this product demo?

The narrator says, “When I reopen settings, my weekly report is set to Friday.” You hear exactly the same sentence in all three clips. Watch what happens **after** the narrator saves the setting. Which clip would you publish?

<div class="demo-films">
<section><h3>Clip A</h3><video controls playsinline preload="metadata" aria-label="Clip A, weekly report settings" src="assets/clip00.mp4"><track kind="captions" srclang="en" label="English" src="assets/screen.vtt"><a href="assets/clip00.mp4">Open clip A</a></video><details><summary>See the verdict</summary><p><strong>Decision 2 and Flash-Lite both chose “match”.</strong></p><p>Friday appears when Settings reopens. The demo shows what the narrator promised.</p></details></section>
<section><h3>Clip B</h3><video controls playsinline preload="metadata" aria-label="Clip B, weekly report settings" src="assets/clip01.mp4"><track kind="captions" srclang="en" label="English" src="assets/screen.vtt"><a href="assets/clip01.mp4">Open clip B</a></video><details><summary>See the verdict</summary><p><strong>Decision 2 and Flash-Lite both chose “conflict”.</strong></p><p>Monday appears when Settings reopens. Ask for a new take.</p></details></section>
<section><h3>Clip C</h3><video controls playsinline preload="metadata" aria-label="Clip C, weekly report settings" src="assets/clip02.mp4"><track kind="captions" srclang="en" label="English" src="assets/screen.vtt"><a href="assets/clip02.mp4">Open clip C</a></video><details><summary>See the verdict</summary><p><strong>Decision 2 and Flash-Lite both chose “unseen”.</strong></p><p>The clip ends on the save confirmation. Ask to see Settings reopened before publishing.</p></details></section>
</div>

We asked whether the setting **after reopening** agreed with the narration. “Preferences saved” tells us the app displayed a confirmation. It leaves the result open. That’s why we gave the models a third choice, “unseen”, alongside “match” and “conflict”.

We made 12 short videos covering four settings. Gemini Decision 2 and Gemini 3.5 Flash-Lite each matched all 12 of our judgments. With the four scripts alone, both chose “unseen” every time.

The footage made the difference here. If your app already uses Flash-Lite to write captions, these examples give you no accuracy reason to switch. If all you need is a verdict, Decision 2 cost about $0.00091 for the 12 videos and Flash-Lite about $0.00256. Those are estimates from one run on six-second simulations.

<details><summary>Inspect the question, the other clips and the recorded answers</summary>

Here’s the Decision 2 request for [Clip A](assets/clip00.mp4). The `data` helper from the lesson example reads the MP4 file. Read the verdict from `answers.setting.choice`.

```js
const setting = {
  "type": "choice",
  "instructions": "Does the visible setting after reopening Settings agree with the specific value stated in the narration? Judge only what the supplied material shows after reopening. Ignore the initial selection and save confirmation.",
  "criteria": {
    "match": "The reopened screen shows the stated value.",
    "conflict": "The reopened screen clearly shows a different value.",
    "unseen": "The reopened setting or spoken value is missing or unreadable. Words alone are insufficient."
  }
};
const demoRequest = {
  model: 'gemini-decision-2',
  input: [{ type: 'video', mime_type: 'video/mp4', data: data('clip00.mp4') }],
  questions: { setting }
};
```


<p>“When I reopen settings, the display language is Spanish.”<br><a href="assets/clip10.mp4">Clip A</a> · <a href="assets/clip11.mp4">Clip B</a> · <a href="assets/clip12.mp4">Clip C</a></p>
<p>“When I reopen settings, my home screen is Calendar.”<br><a href="assets/clip20.mp4">Clip A</a> · <a href="assets/clip21.mp4">Clip B</a> · <a href="assets/clip22.mp4">Clip C</a></p>
<p>“When I reopen settings, the default currency is euros.”<br><a href="assets/clip30.mp4">Clip A</a> · <a href="assets/clip31.mp4">Clip B</a> · <a href="assets/clip32.mp4">Clip C</a></p>
<p><a href="assets/screen-results.json">All 32 recorded answers, criteria, usage and timings (JSON)</a></p>
</details>

## When would I reach for Gemini Decisions?

I’d start with two questions. **What evidence would a person need? What will the app do with the answer?**

- **If you already have the facts, use them.** Count matching shapes from a lesson’s source file. Detect a known tone in a recording. Check whether a file arrived before asking anyone to interpret it.
- **If the answer needs interpretation and the actions are known, try a decision model.** For the product demos, I’d pass a match, send a conflict back for a new take and request the missing footage for an unseen setting.
- **If you need a written explanation on every item, try the model already writing it.** Ask for the judgment in the same call. If only flagged items need an explanation, compare the cost of checking everything first and writing about those few.

Gemini’s particular appeal here is that you can pass a picture, a recording or a video directly to a fixed question. You can also ask several questions about the same files in one call. With the eSpeak recordings, asking about each tile cut the number of broken lessons that slipped through from nine to five. The editor’s queue grew from 12 to 18. Neither outcome follows from the price per call.

## Copyable examples

If you built your app with a coding assistant, ask it where a similar mistake could happen. The [Gemini Decisions skill](#install-this-skill) gives it instructions for evaluating the options.

```text
Use gemini-decision to find a place in this project where two files
can each look right but disagree when someone uses them together.
Show me one concrete example and who would notice. Can we check it
using data we already store? If not, design the smallest comparison
with our current approach. Keep this read-only and offline.
```

<details>
<summary>Prototype the listening game check</summary>

```text
Use gemini-decision to build an offline lesson review screen.
Use a picture, a matching spoken instruction and an answer key.
Test a duplicate target, a missing target, a wrong key, a missing
file and a malformed reply. Keep counts separate from key checks.
Show what a reviewer would see, including a sample of passes.
Estimate the maximum cost before asking to run any live checks.
```

</details>

<span id="four-live-multimodal-examples"></span>
<span id="2-customer-return-photo-order-json-imagejpeg-text"></span>
<span id="3-raw-voicemail-audio-triage-audiom4a-zero-transcription-step"></span>
<span id="schema-confidence-gotchas-to-remember"></span>
<span id="moving-from-decision-1"></span>
<span id="1-pdf-invoice-triage-applicationpdf-layout-watermark"></span>
<span id="4-video-clip-check-videomp4-via-public-https-uri"></span>
<span id="how-gemini-compares-across-all-four-decision-surfaces"></span>

<details>
<summary>Other examples, model choices and migration from Decision 1</summary>

- [Narrated charts](https://github.com/goolamabbas/curated-skills/blob/main/examples/gemini-decision-smoke/slides-direct.json) compare Decision 2 with Gemini 4 Neon on eight preselected slide and audio pairs.
- [A damaged mug and a voice message](https://github.com/goolamabbas/curated-skills/blob/main/examples/gemini-decision-smoke/returns.json) show what changed when we removed the order. [Other recorded checks](https://github.com/goolamabbas/curated-skills/blob/main/examples/gemini-decision-smoke/decision-2.json) cover PDFs, video and grouped questions.
- [Migration and evaluation notes](../../skills/gemini-decision/references/multimodal-and-evaluation.md) cover changed probability ranges, rating confidence and how to test questions together.
- [Perplexity Decisions](../pplx-decision/guide.md) can point you to passages in text. [Exa Decisions](../exa-decision/guide.md) makes judgments during search. [Compare the four approaches](../pplx-decision/model-comparison.md).

</details>

## Install this skill

<details>
<summary>Setup for coding assistants and chat apps</summary>

- **In a coding assistant with local file access**, paste this prompt (omit `for all my projects` if you only want it inside one repository):

```text
Install the gemini-decision skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/curated-skills/main/install.md
```

- **Claude Web, Desktop, or Cowork ZIP upload:** Works on Claude plans that support custom skill uploads (check Anthropic's current plan availability). First turn on **Settings → Capabilities → Create and edit files** (or organization settings on Team/Enterprise plans), download [`gemini-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/gemini-decision.zip), and upload it in **Customize → Skills → + Create skill → Upload a skill** if you want to explore designs or draft standalone code without local repository access. To inspect or edit an existing codebase, use a coding agent with local file access above.

<details>
<summary>Manual folder copy & CLI options</summary>

- **Command Code CLI:** `cmd skills add goolamabbas/curated-skills --skill gemini-decision --global` (installs directly from the repository rather than the checksummed release ZIP).
- **Manual folder install:** Unzip [`gemini-decision.zip`](https://github.com/goolamabbas/curated-skills/releases/latest/download/gemini-decision.zip) and copy the entire `gemini-decision/` folder (`SKILL.md`, `README.md`, `LICENSE`, `references/`, and `agents/`) into your app's skills folder: `~/.claude/skills/` (Claude Code), `~/.agents/skills/` (Codex / ChatGPT Desktop), `~/.config/opencode/skills/` (OpenCode), `~/.commandcode/skills/` (Command Code), or `~/.gemini/config/skills/` (Google Antigravity).
- **Verify it loaded:** In a fresh chat, ask: *"Find the installed gemini-decision skill, read its instructions, and tell me which file you loaded. Do not change any files."*

</details>

See the [full installation guide](../../README.md#installation) for checksums and troubleshooting. Installing the skill installs no packages or credentials; live calls use your own `GEMINI_API_KEY`.

</details>

## Origin and license

Authored and maintained by Yusuf Goolamabbas as part of [Curated Skills](../../README.md), grounded in Google's official [Gemini Decisions API documentation](https://aistudio.google.com/docs/decisions-api) and live multimodal verification runs. Independent practical guide, not an official Google publication.

[MIT](../../skills/gemini-decision/LICENSE). Keep the license notice with copies of this skill.

[Read the agent instructions (SKILL.md)](../../skills/gemini-decision/SKILL.md) · [API baseline snapshot](../../skills/gemini-decision/references/api-snapshot.md) · [Multimodal & evaluation guide](../../skills/gemini-decision/references/multimodal-and-evaluation.md) · [Back to all skills](../../README.md)
