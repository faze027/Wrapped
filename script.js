/* =====================================================================
   DATA — counted from the full chat (1 Jan – 2 Dec 2026).
   F = Fayez, L = Leona. Change anything here and the slides follow.
   ===================================================================== */
const DATA = {
  range: '1 Jan – 2 Dec 2026',
  total: 14380, days: 309, ofDays: 336,
  msgs: { F: 8625, L: 5755 }, words: { F: 70741, L: 23904 },
  busiest: { day: '6 January', n: 537 },
  voice: { L: 999, F: 38, Lmin: 323, streak: 19, streakWhen: '13 Feb, 4:28 am' },
  longestMsg: { chars: 1975, when: '10 Oct' }, textStreak: { n: 38, when: '10 Oct, 5:45 am' },
  // average minutes from the first unanswered message to the reply (no cap, so the days-long waits count)
  reply: { F: 56, L: 170, Ldays: 40, Lmax: '4.5 days', LmaxWhen: '16–21 Jul', Fwaited: 6062, Lwaited: 1994 },   // waited = total hours
  // laughs at Fayez = typed laughs + jokes/memes Leona answered with a voice note; laughs at Leona = Fayez's typed laughs
  laughs: { atF: 161, atFtext: 47, atFvoice: 114, atL: 78 },
  mean: { F: 91, L: 41, Fwords: [['stupid', 29], ['annoying', 22], ['I hate you', 12]], Lwords: [['b****', 13], ['ugly', 6], ['shut up', 4]] },
  love: { F: 165, L: 157 },          // Leona's is an estimate: most of hers are in voice notes
  night: { L: 700, F: 507, nightsL: 72, nightsF: 31,             // midnight–8 am; nights = nights with a message between 12 and 5 am
    hoursL: [62, 43, 80, 55, 103, 85, 145, 127], hoursF: [55, 21, 63, 17, 31, 26, 130, 164] },
  peak: '5 pm', weekday: 'Tuesday',
  starts: { L: 238, F: 134 }, sorry: { L: 65, F: 58 },
  emoji: { L: [['☹️', 210], ['🤨', 134], ['😝', 113]], F: [['😝', 134], ['🤍', 112], ['👀', 52]] },
  words2: { L: [['bre', 81], ['brother', 65], ['bro', 51]], F: [['love', 346], ['Leona', 268], ['wanna', 230]] },
  months: [2813, 2056, 1732, 1532, 720, 900, 524, 773, 827, 1511, 807, 185],
  firstMsg: { when: '24 seconds after midnight', text: "Happy New Year. I love you so so much, and I'm beyond grateful to have you in my life." },
  calls: { n: 48, answered: 32, minutes: 1654, longest: '4-hour', longestWhen: '30 Jan', longestKind: 'video call', longestBy: 'Leona', unansweredF: 16, unansweredL: 0 },
  caps: { L: 1129, F: 410, laugh: 'HAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAHAJAHA', laughWhen: '14 Oct' },
  edits: { F: 183, L: 5 }, deletes: { F: 98, L: 9 },
  streak: { days: 70, from: '1 Jan', to: '11 Mar' }, silence: { text: '3 days 22 hours', when: '28 May – 1 Jun', brokeBy: 'Fayez' },
  media: { photosF: 273, photosL: 25, stickersF: 191, stickersL: 14 },
  questions: { L: 509, F: 370 },
  cast: [['Elita', 38, 'the one we wrote the award document for'], ['Kosova', 37, 'every game, every prayer'], ['Principessa', 46, 'Buongiorno principessa. Bonne nuit principessa. Fayez, 44 of them.']],
  proud: { F: 32, L: 29 }, thanks: { F: 72, L: 130 },
  // "Who said it?" — real lines from the chat. who: 'F' or 'L'
  quiz: [
    { line: 'Scientifically proven according to my calculations', who: 'F', when: '4 Jan', note: 'No calculations were ever shown.' },
    { line: 'for ur bday ill have to build a house in ur honor', who: 'L', when: '27 Feb', note: 'Right after the birthday website. Fair trade.' },
    { line: 'Let’s just agree that “Uhhhhhhhhh” and not elaborating is a bad way to deliver a news', who: 'F', when: '2 Sep', note: 'He’s not wrong.' },
    { line: 'morninggg (itd 8pm btw) i j officially ruined my sleeo schedule', who: 'L', when: '23 Apr', note: 'See: the night shift.' },
    { line: 'i actually genuinely lowkey love you more', who: 'L', when: '16 Mar', note: 'Leona can spell “lowkey”. Fayez’s phone can’t.' },
  ],
  // the websites Fayez built for Leona (GitHub Pages under faze027.github.io)
  sites: [
    ['27 Feb', 'The Birthday Website', '6–7 thousand lines of code instead of a 500-page essay.', 'https://faze027.github.io/LBD/'],
    ['25 Jul', 'The Forehead Game', 'Forehead Stacker, Forehead Frenzy. Fixed overnight so she couldn’t sue.', 'https://faze027.github.io/LMM/'],
    ['1 Oct', 'The Middle Finger Website', 'Turns any photo into a middle-finger Leona.', 'https://faze027.github.io/LeonaMiddleF/'],
    ['28 Oct', 'QAFA 3D', 'A 3D map of Qafa for her project. Then a 2.0.', 'https://faze027.github.io/QAFA-3D-2.0/'],
    ['29 Oct', 'P3 Podcast', 'Built for the P3 final podcast.', 'https://faze027.github.io/p3-podcast/'],
    ['10 Nov', '3D Leona', 'Leona, in three dimensions.', 'https://faze027.github.io/3DLEONA/'],
  ],
  songs: [
    ['Morning Dew', 'Beyoncé', 'assets/covers/morning-dew.jpg'], ['Solitude', 'Billie Holiday', 'assets/covers/solitude.jpg'],
    ['Fashion Killa', 'A$AP Rocky', 'assets/covers/fashion-killa.jpg'], ['Kalamantina', 'Saint Levant', 'assets/covers/kalamantina.jpg'],
    ['Maslahgia', 'Saint Levant', 'assets/covers/maslahgia.jpg'], ['L o s e M y M i n d', 'PARTYNEXTDOOR', 'assets/covers/lose-my-mind.png'],
    ['The Zone', 'The Weeknd', 'assets/covers/the-zone.jpg'],
  ],
};
const fmt = (n) => n.toLocaleString('en-GB');
const hm = (m) => (m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`);
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;

/* little collage pieces, drawn in SVG so nothing is a font emoji */
const smiley = (c, r = 0) => `<svg class="smiley" viewBox="0 0 40 40" style="transform:rotate(${r}deg)"><circle cx="20" cy="20" r="18.5" fill="${c}" stroke="#17162a" stroke-width="1.6"/><ellipse cx="14.2" cy="15.5" rx="2" ry="3.2" fill="#17162a"/><ellipse cx="25.8" cy="15.5" rx="2" ry="3.2" fill="#17162a"/><path d="M10.5 22.5c2.4 6 16.6 6 19 0" fill="none" stroke="#17162a" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const eyes = () => `<svg class="eyes" viewBox="0 0 48 30"><g stroke="#17162a" stroke-width="1.6"><ellipse cx="13" cy="15" rx="11" ry="13.5" fill="#fff"/><ellipse cx="35" cy="15" rx="11" ry="13.5" fill="#fff"/></g><circle cx="16" cy="17" r="5" fill="#17162a"/><circle cx="38" cy="17" r="5" fill="#17162a"/><circle cx="17.5" cy="15" r="1.4" fill="#fff"/><circle cx="39.5" cy="15" r="1.4" fill="#fff"/></svg>`;
const stack = (word, colors, extra = '') => `<div class="deco" style="${extra}">${colors.map((c) => `<div class="outline" style="--c:${c}">${word}</div>`).join('')}</div>`;
const vn = (id, who, src, secs, when) => `<div class="vn a" id="${id}">
  <span class="dot"><svg viewBox="0 0 10 10"><path d="M2 1l7 4-7 4z" fill="var(--navy)"/></svg></span>
  <div class="wave">${Array.from({ length: 34 }, (_, k) => `<i style="height:${20 + Math.round(70 * Math.abs(Math.sin(k * 1.7 + secs) * Math.cos(k * .43)))}%"></i>`).join('')}</div>
  <div class="meta">${who}'s longest<br>${mmss(secs)} · ${when}</div></div>`;
const vs = (rows) => `<div class="vs">${rows.map(([who, n, max, c, label], k) =>
  `<div class="row a" style="--i:${k + 1}"><div class="who">${who}</div><div class="track"><div class="fill" style="--c:${c};--w:${Math.max(18, 100 * n / max)}%;--i:${k}">${label ?? fmt(n)}</div></div></div>`).join('')}</div>`;

const D = DATA;
/* ---------------------------------------------------------------------
   THE SLIDES. Each: background, text colour, seconds on screen, html.
   --------------------------------------------------------------------- */
const SLIDES = [
  // the intro starts by itself after 6 s (or straight away on a tap)
  { bg: 'var(--navy)', dur: 6, html: `
    ${stack('2026', ['var(--orange)', 'var(--pink)', 'var(--lime)'], 'right:-14cqw;top:58cqw;opacity:.55;text-align:right')}
    <div class="deco barcode" style="left:7cqw;bottom:7cqw"></div>
    <div class="deco halftone" style="--c:var(--purple);right:0;top:0;width:34cqw;height:26cqw"></div>
    <div class="kicker a">Fayez &amp; Leona</div>
    <div class="h a" style="--i:1">Your 2026<br><span class="hl">Wrapped</span></div>
    <div class="photo pop" style="--i:2;--r:-3deg;width:72cqw;align-self:center;margin-top:2cqw"><span class="tape"></span><img src="assets/poster.webp" alt=""></div>
    <div class="deco pop" style="--i:3;left:5cqw;top:96cqw">${smiley('#ff5a1f', -14)}</div>
    <div class="deco pop" style="--i:4;right:8cqw;top:44cqw">${eyes()}</div>
    <div class="p s a" style="--i:3;text-align:center">${D.range}. A whole year of us, counted.</div>
    <button class="start" id="startBtn">Tap to start</button>` },

  { bg: 'var(--purple)', dur: 8, html: `
    <div class="deco halftone" style="--c:var(--violet);left:0;bottom:0;width:100%;height:36cqw;opacity:.4"></div>
    <div class="kicker a">The first message of 2026</div>
    <div class="h s a" style="--i:1">Sent <span class="hl">${D.firstMsg.when}</span></div>
    <div class="grow"></div>
    <div class="quote a" style="--i:2">${D.firstMsg.text}</div>
    <div class="note a" style="--i:3">Fayez, 00:00:24. He had it ready.</div>` },

  { bg: 'var(--orange)', fg: 'var(--ink)', dur: 7, html: `
    ${stack(fmt(D.total), ['var(--ink)', 'var(--ink)', 'var(--ink)', 'var(--ink)'], 'left:-6cqw;bottom:-8cqw;opacity:.16')}
    <div class="kicker a">This year you two sent</div>
    <div class="big a" style="--i:1" data-count="${D.total}">0</div>
    <div class="h s a" style="--i:2">messages</div>
    <div class="grow"></div>
    <div class="p a" style="--i:3">You talked on <b>${D.days}</b> of ${D.ofDays} days. That's about <b>${Math.round(D.total / D.ofDays)} a day</b>, every day, for eleven months.</div>
    <div class="deco pop" style="--i:4;right:7cqw;top:20cqw">${smiley('#c8f53a', 12)}</div>` },

  { bg: 'var(--lime)', fg: 'var(--ink)', dur: 7, html: `
    <div class="deco halftone" style="--c:var(--ink);opacity:.12;inset:0"></div>
    <div class="kicker a">Your busiest day</div>
    <div class="h a" style="--i:1">${D.busiest.day}</div>
    <div class="big a" style="--i:2" data-count="${D.busiest.n}">0</div>
    <div class="h s a" style="--i:2">messages in one day</div>
    <div class="grow"></div>
    <div class="p a" style="--i:3">On the agenda: sleeping schedules, hashtags, and compliments of questionable quality.</div>
    <div class="note a" style="--i:4">Fayez: "You're special in a creative way"<br>Leona: "BUT U DONT HAVE TO LIE"</div>` },

  { bg: 'var(--purple)', dur: 8, html: `
    ${stack('TEXT', ['var(--violet)', 'var(--violet)'], 'right:-8cqw;top:12cqw;opacity:.35')}
    <div class="kicker a">Who carried the chat?</div>
    <div class="h s a" style="--i:1">Messages</div>
    ${vs([['Fayez', D.msgs.F, D.msgs.F, 'var(--lime)'], ['Leona', D.msgs.L, D.msgs.F, 'var(--pink)']])}
    <div class="h s a" style="--i:3;margin-top:3cqw">Words typed</div>
    ${vs([['Fayez', D.words.F, D.words.F, 'var(--lime)'], ['Leona', D.words.L, D.words.F, 'var(--pink)']]).replace(/--i:(\d)/g, (m, k) => `--i:${+k + 3}`)}
    <div class="grow"></div>
    <div class="h s a" style="--i:6">But Leona doesn't type.<br><span class="hl pink">Leona talks.</span></div>` },

  { bg: 'var(--navy)', dur: 12, html: `
    <div class="deco halftone" style="--c:var(--pink);right:0;top:0;width:40cqw;height:40cqw;opacity:.5"></div>
    <div class="kicker a">Genre of the year: yap</div>
    <div class="photo pop" style="--i:1;--r:2deg;width:76cqw;align-self:center"><span class="tape"></span><img src="assets/wall-of-yap.jpg" alt="The Great Wall of Yap is back"><div class="cap">28 Sep, after four voice notes in a row</div></div>
    <div class="h s a" style="--i:2"><span class="hl pink">${fmt(D.voice.L)}</span> voice notes from Leona</div>
    <div class="p s a" style="--i:3">That's <b>${Math.floor(D.voice.Lmin / 60)} hours ${D.voice.Lmin % 60} minutes</b> of Leona talking. Record: <b>${D.voice.streak} in a row</b>, ${D.voice.streakWhen}.</div>
    ${vn('vnL', 'Leona', '', 162.6, '7 Oct')}` },

  { bg: 'var(--cream)', fg: 'var(--ink)', dur: 10, html: `
    ${stack('YAP', ['var(--orange)', 'var(--pink)'], 'right:-6cqw;bottom:6cqw;opacity:.5')}
    <div class="kicker a">But it takes one to know one</div>
    <div class="h a" style="--i:1">The Great Wall <span class="hl orange">of Text</span></div>
    <div class="big a" style="--i:2;font-size:18cqw" data-count="${D.words.F}">0</div>
    <div class="p a" style="--i:2">words typed by Fayez. Almost a whole Harry Potter book.</div>
    <div class="p s a" style="--i:3">Longest message: <b>${fmt(D.longestMsg.chars)} characters</b> (${D.longestMsg.when}). Most in a row: <b>${D.textStreak.n} messages</b>, ${D.textStreak.when}.</div>
    <div class="grow"></div>
    <div class="note a" style="--i:4">And Fayez's longest voice note? Longer than hers.</div>
    ${vn('vnF', 'Fayez', '', 202.1, '2 Dec')}` },

  { bg: 'var(--pink)', dur: 10, html: `
    <div class="deco barcode" style="right:7cqw;top:17cqw;transform:rotate(90deg)"></div>
    <div class="kicker a">Who texts back faster?</div>
    <div class="h a" style="--i:1">Not<br>close</div>
    ${vs([['Fayez', D.reply.F, D.reply.L, 'var(--lime)', hm(D.reply.F)], ['Leona', D.reply.L, D.reply.L, 'var(--cream)', hm(D.reply.L)]])}
    <div class="p s a" style="--i:3">Average time to reply, counted from the first unanswered message</div>
    <div class="h s a" style="--i:4">Fayez replies <span class="hl">${Math.round(D.reply.L / D.reply.F)}× faster</span></div>
    <div class="grow"></div>
    <div class="p s a" style="--i:5">Leona left Fayez on read for over a day <b>${D.reply.Ldays} times</b>. Record: <b>${D.reply.Lmax}</b> (${D.reply.LmaxWhen}).</div>` },

  { bg: 'var(--cream)', fg: 'var(--ink)', dur: 8, html: `
    ${stack('WAIT', ['var(--pink)', 'var(--pink)', 'var(--pink)'], 'right:-8cqw;bottom:-4cqw;opacity:.35')}
    <div class="kicker a">Time spent waiting for a reply</div>
    <div class="big a" style="--i:1" data-count="${D.reply.Fwaited}">0</div>
    <div class="h s a" style="--i:2">hours of 2026 Fayez spent<br>waiting on <span class="hl pink">Leona</span></div>
    <div class="grow"></div>
    <div class="p a" style="--i:3">Leona spent <b>${fmt(D.reply.Lwaited)} hours</b> waiting on Fayez.</div>
    <div class="note a" style="--i:4">That's a lot of hours staring at "last seen".</div>` },

  { bg: 'var(--lime)', fg: 'var(--ink)', dur: 9, html: `
    <div class="deco pop" style="--i:2;right:-12cqw;top:26cqw;width:52cqw;--r:10deg">${smiley('#ff3ea5').replace('class="smiley"', 'class="smiley" style="width:52cqw;height:52cqw"')}</div>
    <div class="kicker a">Funniest of 2026</div>
    <div class="h a" style="--i:1">Fayez</div>
    <div class="grow"></div>
    <div class="big a" style="--i:2" data-count="${D.laughs.atF}">0</div>
    <div class="p a" style="--i:3">laughs from Leona: <b>${D.laughs.atFtext}</b> typed HAHAHAs, plus <b>${D.laughs.atFvoice}</b> jokes and memes she answered with a voice note (she was laughing, we all know it).</div>
    <div class="p a" style="--i:4">Fayez laughed at Leona <b>${D.laughs.atL}</b> times.</div>` },

  { bg: 'var(--ink)', dur: 9, html: `
    ${stack('MEAN', ['var(--orange)', 'var(--orange)', 'var(--orange)'], 'left:-4cqw;bottom:-4cqw;opacity:.3')}
    <div class="kicker a">Meanest of 2026</div>
    <div class="h a" style="--i:1"><span class="hl orange">Fayez</span></div>
    ${vs([['Fayez', D.mean.F, D.mean.F, 'var(--orange)', `${D.mean.F} insults`], ['Leona', D.mean.L, D.mean.F, 'var(--cream)', `${D.mean.L}`]])}
    <div class="p s a" style="--i:3"><b>Fayez's top hits:</b> ${D.mean.Fwords.map(([w, n]) => `"${w}" ×${n}`).join(', ')}</div>
    <div class="p s a" style="--i:4"><b>Leona's top hits:</b> ${D.mean.Lwords.map(([w, n]) => `"${w}" ×${n}`).join(', ')}</div>` },

  { bg: 'var(--cream)', fg: 'var(--ink)', dur: 8, html: `
    <div class="deco halftone" style="--c:var(--pink);left:0;bottom:0;width:100%;height:40cqw;opacity:.35"></div>
    <div class="kicker a">Plot twist</div>
    <div class="h s a" style="--i:1">The meanest is also<br><span class="hl pink">the most loving</span></div>
    <div class="big a" style="--i:2" data-count="${D.love.F + D.love.L}">0</div>
    <div class="h s a" style="--i:2">"love you"s</div>
    ${vs([['Fayez', D.love.F, D.love.F, 'var(--pink)'], ['Leona', D.love.L, D.love.F, 'var(--purple)']]).replace(/--i:(\d)/g, (m, k) => `--i:${+k + 3}`)}
    <div class="p s a" style="--i:5">Leona says a lot of hers in voice notes, and we couldn't count every one of those, so hers is an estimate.</div>
    <div class="note a" style="--i:6">Make it make sense.</div>` },

  { bg: 'var(--orange)', fg: 'var(--ink)', dur: 12, html: `
    <div class="kicker a">Your most replayed track</div>
    <div class="h s a" style="--i:1">Listening to Leona</div>
    <div class="memes">
      <div class="photo pop" style="--i:2;--r:-5deg;--w:56cqw;--x:0;--y:0"><span class="tape"></span><img src="assets/drake-uni.jpg" alt="POV: walking to university. Listening to music, no. Listening to Leona, yes."><div class="cap">10 Feb, on the way to uni</div></div>
      <div class="photo pop" style="--i:3;--r:4deg;--w:56cqw;--x:30cqw;--y:42cqw"><span class="tape"></span><img src="assets/drake-work.jpg" alt="The same meme, with university crossed out and work written in."><div class="cap">29 Sep, on the way to work</div></div>
    </div>
    <div class="note a" style="--i:4">"The setting changes but you stay. (That's a threat btw)"</div>` },

  { bg: '#0f1030', dur: 12, html: `
    <div class="deco" style="inset:0;background:radial-gradient(1.2px 1.2px at 20% 30%,#fff 50%,transparent),radial-gradient(1px 1px at 70% 12%,#fff 50%,transparent),radial-gradient(1.4px 1.4px at 85% 44%,#fff 50%,transparent),radial-gradient(1px 1px at 40% 60%,#fff 50%,transparent),radial-gradient(1.2px 1.2px at 12% 78%,#fff 50%,transparent),radial-gradient(1px 1px at 60% 86%,#fff 50%,transparent);opacity:.7"></div>
    <div class="kicker a">Night shift · midnight to 8 am</div>
    <div class="h s a" style="--i:1">Leona's sleep schedule:<br><span class="hl">theoretical</span></div>
    <div class="p s a" style="--i:2">Messages sent between 12 and 8 am: <b>Leona ${fmt(D.night.L)}</b>, Fayez ${fmt(D.night.F)}. Leona was still up after midnight on <b>${D.night.nightsL} nights</b>; Fayez on ${D.night.nightsF}.</div>
    <div class="hours a" style="--i:3">${D.night.hoursL.map((l, h) => {
      const f = D.night.hoursF[h], mx = Math.max(...D.night.hoursL, ...D.night.hoursF);
      return `<div class="hr"><div class="pair"><b style="--h:${100 * l / mx}%;--k:${h};background:var(--lime)"></b><b style="--h:${100 * f / mx}%;--k:${h};background:var(--violet)"></b></div><span>${h === 0 ? 12 : h}</span></div>`;
    }).join('')}</div>
    <div class="legend a" style="--i:3"><i style="background:var(--lime)"></i>Leona <i style="background:var(--violet)"></i>Fayez</div>
    <div class="grow"></div>
    <div class="p a" style="--i:4">Leona's worst hour is <b>4 am</b> (103 messages). Fayez barely exists until 6, then wakes up and outtexts her by 7.</div>
    <div class="note a" style="--i:5">She goes to sleep about when he wakes up.</div>` },


  { bg: 'var(--navy)', dur: 8, html: `
    ${stack('2026', ['var(--pink)', 'var(--orange)'], 'right:-10cqw;top:4cqw;opacity:.25')}
    <div class="kicker a">Signature words</div>
    <div class="p a" style="--i:1">Leona's most used word:</div>
    <div class="h a" style="--i:1"><span class="hl pink">bre</span> ×${D.words2.L[0][1]}</div>
    <div class="p s a" style="--i:2">followed by "brother" ×${D.words2.L[1][1]} and "bro" ×${D.words2.L[2][1]}.</div>
    <div class="p a" style="--i:3;margin-top:3cqw">Fayez's:</div>
    <div class="h a" style="--i:3"><span class="hl">love</span> ×${D.words2.F[0][1]}</div>
    <div class="p s a" style="--i:4">followed by "Leona" ×${D.words2.F[1][1]}. Subtle.</div>
    <div class="grow"></div>
    <div class="kicker a" style="--i:5">Top emojis</div>
    <div class="p a" style="--i:5">Leona ${D.emoji.L.map(([e, n]) => `${e} ${n}`).join('  ')}<br>Fayez ${D.emoji.F.map(([e, n]) => `${e} ${n}`).join('  ')}</div>` },

  { bg: 'var(--orange)', fg: 'var(--ink)', dur: 9, html: `
    <div class="deco barcode" style="left:7cqw;bottom:7cqw"></div>
    <div class="kicker a">On the phone</div>
    <div class="big a" style="--i:1" data-count="${Math.round(D.calls.minutes / 60)}">0</div>
    <div class="h s a" style="--i:2">hours on calls</div>
    <div class="p a" style="--i:3">${D.calls.n} calls. The longest: a <b>${D.calls.longest} ${D.calls.longestKind}</b> on ${D.calls.longestWhen}, and ${D.calls.longestBy} started it.</div>
` },

  { bg: 'var(--pink)', dur: 8, html: `
    ${stack('CAPS', ['var(--cream)', 'var(--cream)', 'var(--cream)'], 'right:-8cqw;top:10cqw;opacity:.25')}
    <div class="kicker a">CAPS LOCK OF THE YEAR</div>
    <div class="h a" style="--i:1">LEONA</div>
    ${vs([['Leona', D.caps.L, D.caps.L, 'var(--lime)'], ['Fayez', D.caps.F, D.caps.L, 'var(--cream)']])}
    <div class="p s a" style="--i:3">messages sent entirely IN CAPITALS</div>
    <div class="grow"></div>
    <div class="kicker a" style="--i:4">Longest laugh of 2026 (${D.caps.laughWhen})</div>
    <div class="scream pop" style="--i:5;--r:-2deg">${D.caps.laugh}</div>
    <div class="note a" style="--i:6">The J at the end is the best part.</div>` },

  { bg: 'var(--cream)', fg: 'var(--ink)', dur: 8, html: `
    <div class="deco halftone" style="--c:var(--orange);right:0;top:0;width:44cqw;height:44cqw;opacity:.35"></div>
    <div class="kicker a">The overthinker</div>
    <div class="h a" style="--i:1"><span class="hl orange">Fayez</span></div>
    <div class="h s a" style="--i:2">edited</div>
    ${vs([['Fayez', D.edits.F, D.edits.F, 'var(--orange)'], ['Leona', D.edits.L, D.edits.F, 'var(--purple)']])}
    <div class="h s a" style="--i:3;margin-top:2cqw">and deleted</div>
    ${vs([['Fayez', D.deletes.F, D.edits.F, 'var(--orange)'], ['Leona', D.deletes.L, D.edits.F, 'var(--purple)']]).replace(/--i:(\d)/g, (m, k) => `--i:${+k + 3}`)}
    <div class="grow"></div>
    <div class="note a" style="--i:5">Fayez proofreads after sending. Leona sends it and means it.</div>` },

  { bg: 'var(--navy)', dur: 8, html: `
    ${stack(String(D.streak.days), ['var(--lime)', 'var(--lime)', 'var(--lime)'], 'right:-6cqw;top:30cqw;opacity:.2')}
    <div class="kicker a">Longest streak</div>
    <div class="big a" style="--i:1" data-count="${D.streak.days}">0</div>
    <div class="h s a" style="--i:2">days in a row<br>without missing one</div>
    <div class="p a" style="--i:3">${D.streak.from} to ${D.streak.to}. Every single day.</div>
    <div class="grow"></div>
    <div class="kicker a" style="--i:4">Longest silence</div>
    <div class="h s a" style="--i:4"><span class="hl pink">${D.silence.text}</span></div>
    <div class="p s a" style="--i:5">${D.silence.when}. ${D.silence.brokeBy} broke it, obviously.</div>` },

  { bg: 'var(--lime)', fg: 'var(--ink)', dur: 8, html: `
    <div class="deco pop" style="--i:3;right:6cqw;top:18cqw">${smiley('#6b2fe0', 14)}</div>
    <div class="kicker a">Sticker king</div>
    <div class="h a" style="--i:1">Fayez</div>
    ${vs([['Fayez', D.media.stickersF, D.media.stickersF, 'var(--ink)'], ['Leona', D.media.stickersL, D.media.stickersF, 'var(--purple)']]).replace(/fill" style="--c:var\(--ink\)/, 'fill" style="color:var(--lime);--c:var(--ink)')}
    <div class="p s a" style="--i:3">stickers sent. Plus <b>${D.media.photosF}</b> photos and memes from Fayez, <b>${D.media.photosL}</b> from Leona.</div>
    <div class="grow"></div>
    <div class="kicker a" style="--i:4">The interrogator</div>
    <div class="h s a" style="--i:4">Leona asked <span class="hl pink">${D.questions.L}</span> questions</div>
    <div class="p s a" style="--i:5">Fayez asked ${D.questions.F}. Leona sent a raised eyebrow 134 times.</div>` },

  { bg: 'var(--pink)', dur: 10, html: `
    <div class="deco halftone" style="--c:var(--purple);right:0;top:0;width:40cqw;height:30cqw;opacity:.45"></div>
    <div class="kicker a">Your texting personality</div>
    <div class="h s a" style="--i:1">Leona is…</div>
    <div class="ptype pop" style="--i:2;--r:-1deg">
      <div class="code"><b><span>N</span></b><b><span>O</span></b><b><span>Y</span></b></div>
      <div class="name">The Night Owl Yapper</div>
      <div class="p s">Doesn't type, talks. Doesn't sleep, texts. Says everything in capitals, and means it.</div>
    </div>
    <div class="evidence a" style="--i:3">
      <div>voice notes sent<b>${fmt(D.voice.L)}</b></div>
      <div>nights still up after midnight<b>${D.night.nightsL}</b></div>
      <div>messages in ALL CAPS<b>${fmt(D.caps.L)}</b></div>
    </div>` },

  { bg: 'var(--cream)', fg: 'var(--ink)', dur: 10, html: `
    <div class="deco halftone" style="--c:var(--orange);left:0;bottom:0;width:100%;height:28cqw;opacity:.3"></div>
    <div class="kicker a">Your texting personality</div>
    <div class="h s a" style="--i:1">Fayez is…</div>
    <div class="ptype pop" style="--i:2;--r:1deg">
      <div class="code"><b><span>W</span></b><b><span>O</span></b><b><span>T</span></b></div>
      <div class="name">The Great Wall of Text</div>
      <div class="p s">Why say it in one message when you can say it in thirty-eight? Replies fast, writes long, and edits after sending.</div>
    </div>
    <div class="evidence a" style="--i:3">
      <div>words typed<b>${fmt(D.words.F)}</b></div>
      <div>longest message, in characters<b>${fmt(D.longestMsg.chars)}</b></div>
      <div>messages edited or deleted<b>${D.edits.F + D.deletes.F}</b></div>
    </div>` },

  { bg: 'var(--ink)', dur: 16, html: `
    ${stack('&lt;/&gt;', ['var(--lime)', 'var(--lime)', 'var(--lime)'], 'right:-6cqw;bottom:-6cqw;opacity:.14')}
    <div class="kicker a">Built with love (and code)</div>
    <div class="h s a" style="--i:1"><span class="hl">${D.sites.length} websites</span><br>Fayez made for Leona</div>
    <div class="sites">${D.sites.map(([d, t, l, url], k) => `<a class="site a" style="--i:${k + 2}" href="${url}" target="_blank" rel="noopener"><span class="d">${d}</span><div><div class="t">${t}</div><div class="l">${l}</div></div><svg viewBox="0 0 10 10"><path d="M3 1h6v6M9 1L1 9"/></svg></a>`).join('')}</div>
    <div class="p s a" style="--i:8;opacity:.7">Tap any of them to open it.</div>` },

  { bg: 'var(--ink)', dur: 9, html: `
    <div class="kicker a">The supporting cast</div>
    <div class="h s a" style="--i:1">Most mentioned<br>(that aren't you two)</div>
    <div class="cast">${D.cast.map(([n, c, why], k) => `<div class="c a" style="--i:${k + 2}"><div><b>${n}</b><i>${why}</i></div><span>×${c}</span></div>`).join('')}</div>` },

  { bg: 'var(--pink)', dur: 11, html: `
    <div class="kicker a">The meme hall of fame</div>
    <div class="memes">
      <div class="photo pop" style="--i:1;--r:-6deg;--w:46cqw;--x:0;--y:0"><span class="tape"></span><img src="assets/absolute-cinema.jpg" alt="Absolute Cinema"><div class="cap">Love Island assist</div></div>
      <div class="photo pop" style="--i:2;--r:5deg;--w:40cqw;--x:46cqw;--y:2cqw"><span class="tape"></span><img src="assets/good-girl-star.jpg" alt="You earned 1 good girl star"><div class="cap">earned it</div></div>
      <div class="photo pop" style="--i:3;--r:3deg;--w:48cqw;--x:2cqw;--y:52cqw"><img src="assets/blood-clots.jpg" alt="The doctor said I had blood clots. But I ain't Jamaican, man"><div class="cap">blood clots</div></div>
      <div class="photo pop" style="--i:4;--r:-4deg;--w:36cqw;--x:50cqw;--y:46cqw"><span class="tape"></span><img src="assets/shrek.jpg" alt="Shrek"><div class="cap">the home wrecker</div></div>
      <div class="photo pop" style="--i:5;--r:6deg;--w:42cqw;--x:22cqw;--y:84cqw"><span class="tape"></span><img src="assets/this-is-fine.jpg" alt="This is fine"><div class="cap">this is fine</div></div>
    </div>` },

  ...D.quiz.map((q, n) => ({ bg: ['var(--navy)', 'var(--purple)', 'var(--ink)', 'var(--navy)', 'var(--purple)'][n % 5], dur: 0, quiz: q, html: `
    ${n === 0 ? stack('WHO?', ['var(--lime)', 'var(--lime)', 'var(--lime)'], 'right:-10cqw;bottom:-6cqw;opacity:.18') : ''}
    <div class="kicker a">Who said it? · ${n + 1} of ${D.quiz.length}</div>
    <div class="grow"></div>
    <div class="quote-card pop" style="--i:1;--r:-1.5deg">${q.line}</div>
    <div class="grow"></div>
    <div class="answers a" style="--i:2"><button data-who="F">Fayez</button><button data-who="L">Leona</button></div>
    <div class="reveal"><div class="verdict"></div><div class="p s" style="margin-top:1.6cqw">${q.who === 'F' ? 'Fayez' : 'Leona'}, ${q.when}. ${q.note}</div>
      ${n === D.quiz.length - 1 ? '<div class="score" style="margin-top:3cqw"></div>' : ''}</div>` })),

  { bg: 'var(--lime)', fg: 'var(--ink)', dur: 8, html: `
    <div class="kicker a">Month by month</div>
    <div class="h a" style="--i:1">January was <span class="hl pink">unhinged</span></div>
    <div class="p a" style="--i:2">${fmt(D.months[0])} messages in January alone.</div>
    <div class="grow"></div>
    <div class="months a" style="--i:2">${D.months.map((n, k) => `<div class="m"><b class="${k === 0 ? 'peak' : ''}" style="--h:${Math.max(3, 100 * n / Math.max(...D.months))}%;--k:${k};background:${k === 0 ? 'var(--pink)' : 'var(--ink)'}"></b><span>${'JFMAMJJASOND'[k]}</span></div>`).join('')}</div>` },

  { bg: 'var(--ink)', dur: 9, html: `
    <div class="kicker a">Your 2026 soundtrack</div>
    <div class="h s a" style="--i:1">Songs that sound like you</div>
    <div class="songs">${D.songs.map(([title, artist, cover], k) =>
      `<div class="s a" style="--i:${k + 2}"><div class="n">${k + 1}</div><img src="${cover}" alt=""><div><div class="t">${title}</div><div class="ar">${artist}</div></div></div>`).join('')}</div>` },

  { bg: 'var(--purple)', dur: 9, html: `
    ${stack('PROUD', ['var(--violet)', 'var(--violet)', 'var(--violet)'], 'left:-6cqw;bottom:-6cqw;opacity:.3')}
    <div class="kicker a">The stat that matters</div>
    <div class="h s a" style="--i:1">"Proud of you"</div>
    <div class="big a" style="--i:2" data-count="${D.proud.F + D.proud.L}">0</div>
    <div class="p a" style="--i:3">times this year. Fayez ${D.proud.F}, Leona ${D.proud.L}.</div>
    <div class="grow"></div>
    <div class="p a" style="--i:4">And "thank you": Fayez <b>${D.thanks.F}</b>, Leona <b>${D.thanks.L}</b>.</div>
    <div class="h s a" style="--i:5">Leona says thank you<br><span class="hl">almost twice as much.</span></div>` },

  { bg: 'var(--navy)', dur: 0, html: `
    ${stack('WRAPPED', ['var(--pink)', 'var(--lime)'], 'left:-4cqw;bottom:16cqw;opacity:.25')}
    <div class="kicker a">Fayez &amp; Leona · 2026</div>
    <div class="sum pop" style="--i:1;--r:-1.5deg">
      <div class="wide"><img src="assets/poster.webp" alt=""><div><div class="lab">Messages</div><div class="val" style="font-size:9cqw">${fmt(D.total)}</div></div></div>
      <div><div class="lab">Top yapper</div><div class="val">Leona</div></div>
      <div><div class="lab">Top texter</div><div class="val">Fayez</div></div>
      <div><div class="lab">Funniest</div><div class="val">Fayez</div></div>
      <div><div class="lab">Meanest</div><div class="val">Fayez</div></div>
      <div><div class="lab">Left on read</div><div class="val">Leona (${D.reply.Ldays}×)</div></div>
      <div><div class="lab">Voice notes</div><div class="val">${fmt(D.voice.L + D.voice.F)}</div></div>
      <div><div class="lab">Top track</div><div class="val">Listening to Leona</div></div>
      <div><div class="lab">Top genre</div><div class="val">Yap</div></div>
      <div><div class="lab">Caps lock</div><div class="val">Leona</div></div>
      <div><div class="lab">Hours on calls</div><div class="val">${Math.round(D.calls.minutes / 60)}</div></div>
    </div>
    <div class="grow"></div>
    <div class="btns a" style="--i:3"><button class="btn" id="replay">Watch it again</button></div>` },
];

/* ---------------------------------------------------------------------
   The player: progress bars, tap left/right, hold to pause, keys.
   --------------------------------------------------------------------- */
const $ = (id) => document.getElementById(id);
const slidesEl = $('slides'), barsEl = $('bars');
SLIDES.forEach((s, k) => {
  const el = document.createElement('section');
  el.className = 'slide'; el.style.setProperty('--bg', s.bg); if (s.fg) el.style.setProperty('--fg', s.fg);
  el.innerHTML = s.html; slidesEl.appendChild(el); s.el = el;
  barsEl.insertAdjacentHTML('beforeend', '<i><b></b></i>');
});
const fills = [...barsEl.querySelectorAll('b')];
let cur = -1, t0 = 0, elapsed = 0, held = false, holdTimer = 0;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function show(k) {
  k = Math.max(0, Math.min(SLIDES.length - 1, k));
  SLIDES.forEach((s, j) => s.el.classList.toggle('on', j === k));
  fills.forEach((f, j) => (f.style.width = j < k ? '100%' : '0%'));
  cur = k; elapsed = 0; t0 = performance.now();
  frozen = false; setPaused();
  document.body.classList.toggle('first', k === 0);
  $('card').style.setProperty('--hud', SLIDES[k].fg || 'var(--cream)');   // header + bars match the slide's text colour
  // re-run the entrance animations
  const el = SLIDES[k].el; el.querySelectorAll('.a,.pop').forEach((n) => { n.style.animation = 'none'; n.offsetWidth; n.style.animation = ''; });
  countUp(el);
  if (SLIDES[k].quiz) resetQuiz(SLIDES[k]);
}
const next = () => (cur < SLIDES.length - 1 ? show(cur + 1) : null);
const prev = () => show(cur - 1);

function tick(now) {
  const s = SLIDES[cur];
  if (s && s.dur && !isPaused()) {
    elapsed += now - t0;
    const p = Math.min(1, elapsed / (s.dur * 1000));
    fills[cur].style.width = p * 100 + '%';
    if (p >= 1) next();
  }
  t0 = now;
  requestAnimationFrame(tick);
}

function countUp(el) {
  el.querySelectorAll('[data-count]').forEach((n) => {
    const to = +n.dataset.count, start = performance.now(), ms = reduced ? 0 : 1500;
    const step = (t) => { const p = ms ? Math.min(1, (t - start) / ms) : 1; n.textContent = fmt(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}

/* ---------------------------------------------------------------------
   Freezing and moving
   - click / tap anywhere: freeze the slide (click again to carry on)
   - hold a finger or the mouse down: frozen while you hold, plays on release
   - swipe left / right, the side arrows, or the arrow keys: next / previous
   - space: freeze / unfreeze
   --------------------------------------------------------------------- */
let frozen = false;
const isPaused = () => frozen || held;
function setPaused() {
  document.body.classList.toggle('paused', isPaused());
  $('frozenTxt').textContent = held ? 'Frozen · let go to play' : 'Frozen · tap to play';
  $('hint').style.opacity = isPaused() ? 0 : .7;
}
const card = $('card');
let down = null;
card.addEventListener('pointerdown', (e) => {
  if (e.target.closest('button, a')) { down = null; return; }
  down = { x: e.clientX, y: e.clientY };
  try { card.setPointerCapture(e.pointerId); } catch (err) {}
  clearTimeout(holdTimer);
  holdTimer = setTimeout(() => { held = true; setPaused(); }, 260);
});
card.addEventListener('pointerup', (e) => {
  clearTimeout(holdTimer);
  if (!down) return;
  const dx = e.clientX - down.x, dy = e.clientY - down.y; down = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { held = false; dx < 0 ? goNext() : goPrev(); return; }   // swipe
  if (held) { held = false; setPaused(); return; }                                                            // let go after holding
  if (cur === 0) { begin(); return; }                                                                         // the intro just starts
  frozen = !frozen; setPaused();                                                                              // a click freezes / unfreezes
});
card.addEventListener('pointercancel', () => { clearTimeout(holdTimer); down = null; if (held) { held = false; setPaused(); } });
card.addEventListener('contextmenu', (e) => e.preventDefault());   // a long press shouldn't open a menu

function goNext() { cur === 0 ? begin() : next(); }
function goPrev() { if (cur > 1) prev(); }
$('navNext').addEventListener('click', goNext);
$('navPrev').addEventListener('click', goPrev);
addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') goNext();
  if (e.key === 'ArrowLeft') goPrev();
  if (e.key === 'Enter' && cur === 0) begin();
  if (e.key === ' ') { e.preventDefault(); if (cur === 0) begin(); else { frozen = !frozen; setPaused(); } }
});

/* who said it? — pick a name, see the answer, then the slide moves on by itself */
let quizScore = {};
function resetQuiz(s) {
  s.dur = 0; s.el.classList.remove('answered');
  s.el.querySelectorAll('.answers button').forEach((b) => { b.disabled = false; b.className = ''; });
}
SLIDES.forEach((s, n) => {
  if (!s.quiz) return;
  s.el.querySelectorAll('.answers button').forEach((b) => b.addEventListener('click', () => {
    const ok = b.dataset.who === s.quiz.who;
    quizScore[n] = ok;
    s.el.querySelectorAll('.answers button').forEach((x) => { x.disabled = true; x.classList.add(x.dataset.who === s.quiz.who ? 'right' : 'wrong'); });
    s.el.querySelector('.verdict').textContent = ok ? 'Correct' : 'Nope';
    const sc = s.el.querySelector('.score');
    if (sc) { const all = Object.values(quizScore); sc.textContent = `You got ${all.filter(Boolean).length} of ${all.length}`; }
    s.el.classList.add('answered');
    s.dur = 5; elapsed = 0;                      // give it 5 seconds to read, then carry on
  }));
});

function begin() { quizScore = {}; show(1); }
$('startBtn').addEventListener('click', (e) => { e.stopPropagation(); begin(); });
$('replay').addEventListener('click', () => begin());

show(0);
requestAnimationFrame(tick);
