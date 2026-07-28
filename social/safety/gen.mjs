// Generates 6 square slides (1080x1080) for the Safety post kit,
// matching the London Decides carousel template (housing kit reference):
// hook -> big-number slides -> real-question quote -> ask bullets -> CTA.
import { writeFileSync } from 'node:fs';

const css = `
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:1080px;height:1080px;overflow:hidden}
  body{background:#1E1B18;color:#F5F2EC;font-family:'Archivo',sans-serif;
    display:flex;flex-direction:column;padding:76px 80px 64px}
  .black{font-family:'Archivo Black',sans-serif;font-weight:400}
  .gold{color:#E3A44A}.grey{color:#A9A29A}
  .micro{font-size:19px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#7E776E}
  .bignum{font-family:'Archivo Black',sans-serif;font-size:300px;line-height:.95;
    letter-spacing:-.03em;font-variant-numeric:tabular-nums;margin-left:-8px}
  .subhead{font-weight:700;font-size:46px;line-height:1.22;margin-top:26px;letter-spacing:-.01em}
  .body{font-weight:400;font-size:29px;line-height:1.45;color:#A9A29A;margin-top:28px;max-width:880px}
  .body b{color:#F5F2EC;font-weight:600}
  .src{margin-top:auto;font-size:17px;font-weight:600;letter-spacing:.1em;
    text-transform:uppercase;color:#5E584F;line-height:1.5}
`;

const page = body => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body>${body}</body></html>`;

const slides = [

// 1 — hook
`<div style="flex:1;display:flex;flex-direction:column;justify-content:center">
  <div style="font-weight:700;font-size:74px;line-height:1.16;letter-spacing:-.015em;max-width:900px">
    London&rsquo;s crime rate fell 18.5% since 2019.
    <span class="gold">Violent crime is up 19%.</span>
  </div>
</div>
<div style="display:flex;align-items:baseline">
  <span class="micro">Swipe</span>
  <span class="black" style="margin-left:auto;font-size:34px">LD</span>
</div>`,

// 2 — big number: +19%
`<div class="bignum">+19%</div>
<div class="subhead">violent crime severity vs 2019 &mdash; in the same table that says crime is falling.</div>
<div class="body">Statistics Canada&rsquo;s Crime Severity Index for London: total severity is down 18.5% since 2019 and has fallen every year since 2021. Underneath, the violent index sits 19% <b>above</b> 2019, while the non-violent index is 29% <b>below</b>. A candidate saying &ldquo;crime is falling&rdquo; and one saying &ldquo;violent crime is worse than before the pandemic&rdquo; are both quoting this table correctly. Both are real. They are not the same thing.</div>
<div class="src">StatCan Crime Severity Index, table 35-10-0026-01 (2019&ndash;2024)</div>`,

// 3 — big number: $672M
`<div class="bignum" style="font-size:270px">$672M</div>
<div class="subhead">the police budget &mdash; and council can only vote it as one number.</div>
<div class="body">The 2024&ndash;2027 police budget was the largest single driver of 2024&rsquo;s 8.7% tax increase, roughly 5 of the 8.7 points. Under provincial law, council approves only the bottom-line total: <b>no line items, in either direction</b>. And no one you elect can direct where officers go &mdash; deployment belongs to the chief, by statute. &ldquo;More foot patrols downtown&rdquo; is a promise nobody on your ballot can order.</div>
<div class="src">Community Safety and Policing Act, 2019; Global News; CBC (Feb 2024)</div>`,

// 4 — the real question
`<div class="micro" style="color:#E3A44A">So, the real question</div>
<div class="black gold" style="font-size:96px;line-height:.6;margin-top:44px">&ldquo;</div>
<div style="font-weight:700;font-size:52px;line-height:1.24;letter-spacing:-.01em;margin-top:26px;max-width:900px">
  Are you okay voting on a safety promise that no one you elect has the power to deliver?
  What would you ask a candidate to commit to instead?
</div>
<div class="body" style="margin-top:30px">Take your answers to the candidates. The next slide is how.</div>
<div class="src" style="letter-spacing:.14em">London Decides</div>`,

// 5 — ask
`<div style="font-weight:700;font-size:54px;line-height:1.2;letter-spacing:-.01em;max-width:880px">When a candidate talks about safety, ask:</div>
<div style="display:flex;flex-direction:column;gap:34px;margin-top:52px">
  ${[
    `Crime is down 18.5% overall but violent crime is up 19%. <b>Which line will you be judged on</b> &mdash; and what number do you promise, by when?`,
    `Council can only vote the police budget as one total. Up, down, or flat next term &mdash; and if the board says your number is too low, <b>do you hold your ground?</b>`,
    `Ten more officers cost about $1.2M a year. Matching Ontario&rsquo;s average staffing rate is ~170 officers &mdash; $20M+ a year, over 2 points of tax. <b>Which are you actually proposing?</b>`,
  ].map(t => `<div style="display:flex;gap:24px">
    <span style="flex:none;width:14px;height:14px;border-radius:50%;background:#E3A44A;margin-top:14px"></span>
    <span style="font-size:31px;line-height:1.42;color:#A9A29A;font-weight:400">${t}</span>
  </div>`).join('')}
</div>
<style>b{color:#F5F2EC;font-weight:600}</style>`,

// 6 — CTA
`<div style="flex:1;display:flex;flex-direction:column;justify-content:center">
  <div style="font-weight:700;font-size:58px;line-height:1.24;letter-spacing:-.01em;max-width:880px">
    The next police budget gets written by this council.
    <span class="gold">Vote October 26.</span>
  </div>
  <div class="grey" style="font-size:26px;font-weight:600;margin-top:26px">Your ward &middot; Your city &middot; <span class="gold">Your call</span></div>
</div>`,
];

slides.forEach((b, i) => writeFileSync(`slide-${i + 1}.html`, page(b)));
console.log('wrote', slides.length, 'slides');
