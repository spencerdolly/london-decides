// Generates 7 slide HTML files (1080x1350) for the Safety post kit.
import { writeFileSync } from 'node:fs';

const css = `
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:1080px;height:1350px;overflow:hidden}
  body{background:#23201C;color:#FAF7F2;font-family:'Archivo',sans-serif;
    display:flex;flex-direction:column;padding:84px 84px 64px}
  .eyebrow{display:flex;align-items:center;gap:14px;font-weight:600;font-size:27px;
    letter-spacing:.06em;text-transform:uppercase}
  .eyebrow .dot{width:18px;height:18px;border-radius:50%;background:#E9A83E}
  .eyebrow .file{margin-left:auto;color:#B7B0A4;font-size:24px}
  .black{font-family:'Archivo Black',sans-serif;font-weight:400}
  main{flex:1;display:flex;flex-direction:column;justify-content:center;gap:44px}
  .head{color:#B7B0A4;font-weight:700;font-size:30px;letter-spacing:.14em;text-transform:uppercase}
  .head::after{content:"";display:block;width:96px;height:6px;background:#E9A83E;margin-top:18px}
  .marigold{color:#E9A83E}.teal{color:#7FB3B8}.dim{color:#B7B0A4}
  .punch{font-weight:700;font-size:44px;line-height:1.25}
  footer{display:flex;align-items:baseline;gap:18px;color:#B7B0A4;font-size:25px;font-weight:400}
  footer .site{margin-left:auto;color:#E9A83E;font-weight:700}
  .num{font-variant-numeric:tabular-nums}
`;

const page = (n, body) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body>
  <div class="eyebrow"><span class="dot"></span><span>London Decides</span><span class="file">The Safety File &middot; ${n}/7</span></div>
  ${body}
</body></html>`;

const slides = [
// 1 — hook
`<main style="gap:56px">
  <div>
    <div class="black marigold" style="font-size:104px;line-height:1.04">&ldquo;Crime is falling.&rdquo;</div>
  </div>
  <div>
    <div class="black teal" style="font-size:104px;line-height:1.04">&ldquo;Violent crime is worse than before the pandemic.&rdquo;</div>
  </div>
  <div class="punch" style="font-size:52px">Both are quoting the same StatCan table.<br><span class="dim">Correctly.</span></div>
</main>
<footer><span>London, Ontario &middot; election 2026</span><span class="site">swipe &rarr;</span></footer>`,

// 2 — the two lines
`<main>
  <div class="head">The two crime lines</div>
  <div>
    <div class="black num" style="font-size:150px;line-height:1">&minus;18.5%</div>
    <div style="font-size:34px;font-weight:600;margin-top:10px">total crime severity since 2019 &mdash; down every year since 2021</div>
  </div>
  <div style="display:flex;gap:36px">
    <div style="flex:1;border-top:6px solid #7FB3B8;padding-top:26px">
      <div class="black teal num" style="font-size:96px">+19%</div>
      <div style="font-size:31px;margin-top:10px">violent crime severity, still <b>above</b> its 2019 level</div>
    </div>
    <div style="flex:1;border-top:6px solid #E9A83E;padding-top:26px">
      <div class="black marigold num" style="font-size:96px">&minus;29%</div>
      <div style="font-size:31px;margin-top:10px">non-violent crime severity, well <b>below</b> 2019</div>
    </div>
  </div>
  <div class="punch">A candidate quoting only one line is telling you half the story.</div>
</main>
<footer><span>Source: StatCan table 35-10-0026-01</span><span class="site">londondecides.ca</span></footer>`,

// 3 — the budget
`<main>
  <div class="head">The budget underneath</div>
  <div>
    <div class="black marigold num" style="font-size:190px;line-height:1">$672M</div>
    <div style="font-size:36px;font-weight:600;margin-top:12px">police budget, 2024&ndash;2027</div>
  </div>
  <div class="punch">The largest single driver of 2024&rsquo;s 8.7% tax increase &mdash; roughly 5 of the 8.7 points.</div>
  <div style="display:flex;flex-wrap:wrap;gap:16px">
    ${['97 new officers','body-worn cameras','a public-order drone','a 2nd armoured vehicle','$42M toward a training campus']
      .map(t=>`<span style="border:3px solid #3A352E;border-radius:50px;padding:14px 26px;font-size:29px;font-weight:600">${t}</span>`).join('')}
  </div>
</main>
<footer><span>Sources: Global News &middot; CBC</span><span class="site">londondecides.ca</span></footer>`,

// 4 — the catch
`<main>
  <div class="head">Here&rsquo;s the catch</div>
  <div class="black" style="font-size:96px;line-height:1.06">Council votes the police budget as <span class="marigold">one number.</span></div>
  <div style="display:flex;flex-direction:column;gap:26px;font-size:37px;font-weight:600">
    <div style="display:flex;gap:20px"><span class="marigold black">&times;</span><span>No line items &mdash; in either direction. That&rsquo;s provincial law.</span></div>
    <div style="display:flex;gap:20px"><span class="marigold black">&times;</span><span>Nobody you elect can direct where officers go. That&rsquo;s the chief&rsquo;s call, by statute.</span></div>
  </div>
  <div class="punch dim">&ldquo;More foot patrols downtown&rdquo; is a promise no one on your ballot can order.</div>
</main>
<footer><span>Source: Community Safety and Policing Act, 2019</span><span class="site">londondecides.ca</span></footer>`,

// 5 — price tags
`<main>
  <div class="head">What safety promises cost</div>
  <div style="display:flex;flex-direction:column;gap:40px">
    <div style="display:flex;align-items:baseline;gap:28px">
      <div class="black num" style="font-size:110px;line-height:1">$120,445</div>
      <div style="font-size:32px;font-weight:600" class="dim">one constable, per year<br>(base salary)</div>
    </div>
    <div style="display:flex;align-items:baseline;gap:28px">
      <div class="black num" style="font-size:110px;line-height:1">&asymp; $1.2M</div>
      <div style="font-size:32px;font-weight:600" class="dim">ten officers, per year</div>
    </div>
  </div>
  <div class="punch">London staffs about <span class="teal">20% below</span> the Ontario rate. Matching it &asymp; 170 more officers &asymp; <span class="marigold">$20M+ a year</span> &mdash; more than 2 points on your taxes.</div>
</main>
<footer><span>Sources: LPS salary grid &middot; StatCan</span><span class="site">londondecides.ca</span></footer>`,

// 6 — what your vote reaches
`<main>
  <div class="head">What your vote actually reaches</div>
  <div>
    <div class="black num" style="font-size:230px;line-height:1"><span class="marigold">4</span><span class="dim" style="font-size:130px"> of </span><span>7</span></div>
    <div style="font-size:40px;font-weight:700;margin-top:14px;line-height:1.3">seats on the police board trace to the council elected October&nbsp;26.</div>
  </div>
  <div class="punch dim">And the next multi-year police budget &mdash; 2028 to 2031 &mdash; gets negotiated by the people you pick this fall.</div>
</main>
<footer><span>Source: CBC</span><span class="site">londondecides.ca</span></footer>`,

// 7 — CTA
`<main>
  <div class="head">Ask your candidates</div>
  <div class="black" style="font-size:82px;line-height:1.12">&ldquo;If no one I can elect can order officers to a street &mdash; <span class="marigold">how exactly will you deliver your promise?</span>&rdquo;</div>
  <div style="display:flex;flex-direction:column;gap:20px;font-size:36px;font-weight:600">
    <div>Every number on these slides is sourced.</div>
    <div class="marigold">londondecides.ca &middot; link in bio</div>
  </div>
  <div style="align-self:flex-start;background:#E9A83E;color:#2a2213;font-weight:700;font-size:40px;
       padding:20px 40px;border-radius:16px" class="black">VOTE OCTOBER 26</div>
</main>
<footer><span>Nonpartisan &middot; evidence both ways, always</span><span class="site">londondecides.ca</span></footer>`,
];

slides.forEach((b, i) => writeFileSync(`slide-${i + 1}.html`, page(i + 1, b)));
console.log('wrote', slides.length, 'slides');
