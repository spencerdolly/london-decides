// Assembles the Safety post-kit HTML with the 7 slides embedded as base64 PNGs.
import { readFileSync, writeFileSync } from 'node:fs';

const img = n => `data:image/png;base64,${readFileSync(`slide-${n}.png`).toString('base64')}`;

const fb = `Two candidates will knock on your door this fall. One will tell you crime in London is falling. The other will tell you violent crime is worse than before the pandemic. Check both claims against Statistics Canada's crime severity table and you'll find something annoying: both are right. Total crime severity is down 18.5% since 2019 and has fallen every year since 2021. The violent-crime index is still about 19% above its 2019 level. Underneath both lines sits a $672-million police budget for 2024 through 2027, the single largest driver of 2024's 8.7% tax increase. And one legal fact most campaign promises skip: council votes that budget as one number. No line items, in either direction. Nobody you elect, not council, not the board, not the mayor, can direct where officers actually go. That's the chief's call, by provincial statute. So what does your October 26 vote actually reach? Four of the police board's seven seats, and the council side of the next multi-year police budget, 2028 to 2031. Swipe for the numbers, and for the question worth asking anyone who promises you safety. Full sourcing in the first comment.`;

const fc = `Every source and the full writeup: londondecides.ca/files/safety/`;

const ttTitle = `Crime in London is down 18.5%. Violent crime is up 19%. Both are true`;

const tt = `London, Ontario's crime numbers point both ways: total crime severity is down 18.5% since 2019, violent crime is still up 19%. And the $672M police budget? Council can only vote it up or down as one single number, and can't send one officer anywhere — that's the chief's call, by law. The council you elect October 26 picks 4 of the police board's 7 seats. #ldnont #LondonOntario #LondonDecides #Police #CityHall`;

const ig = `"Crime is falling." "Violent crime is worse than before the pandemic." Both quote the same StatCan table, correctly. Total crime severity is down 18.5% since 2019; the violent index is still up 19%. Underneath: a $672M police budget council can only vote as one number, and officer deployment no politician can order. Your October 26 vote reaches 4 of the police board's 7 seats. Swipe for what safety promises actually cost. Full sourcing at londondecides.ca (link in bio). #ldnont #LondonOntario #LondonDecides #Police #CityHall`;

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const html = `<title>Post kit: Crime is down, crime is up — both are true</title>
<style>
  :root{
    --ink:#23201C; --panel:#2C2823; --line:#3A352E;
    --cream:#FAF7F2; --dim:#B7B0A4; --marigold:#E9A83E; --teal:#7FB3B8;
  }
  *{box-sizing:border-box}
  body{margin:0;background:var(--ink);color:var(--cream);
    font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
    line-height:1.5;-webkit-text-size-adjust:100%}
  .wrap{max-width:520px;margin:0 auto;padding:22px 18px 72px;
    display:flex;flex-direction:column;gap:0}
  header{display:flex;align-items:center;gap:8px;font-weight:700;letter-spacing:.02em;font-size:15px}
  header .dot{width:9px;height:9px;border-radius:50%;background:var(--marigold);display:inline-block}
  header .plat{margin-left:auto;font-weight:600;font-size:11px;color:var(--teal);
    text-transform:uppercase;letter-spacing:.08em}
  h1{font-size:24px;line-height:1.18;margin:20px 0 4px;text-wrap:balance;font-weight:800;color:var(--marigold)}
  .sub{color:var(--dim);font-size:14px;margin:0 0 8px}
  h2{font-size:12px;text-transform:uppercase;letter-spacing:.09em;color:var(--marigold);
    margin:0 0 10px;font-weight:700}
  h2 .hint{text-transform:none;letter-spacing:0;color:var(--dim);font-weight:600;font-size:11px}
  .block{margin-top:26px}
  ol.steps{margin:0;padding-left:1.15em;color:var(--cream)}
  ol.steps li{margin:6px 0}
  ol.steps b{color:var(--teal)}
  .copybox{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:14px}
  .copybox p{margin:0;font-size:15px;color:var(--cream);white-space:pre-wrap;word-wrap:break-word}
  button.copy{margin-top:12px;width:100%;border:0;border-radius:10px;padding:12px 14px;
    background:var(--marigold);color:#2a2213;font-weight:700;font-size:15px;cursor:pointer;
    -webkit-tap-highlight-color:transparent;transition:background .12s}
  button.copy:active{transform:translateY(1px)}
  button.copy:focus-visible{outline:3px solid var(--teal);outline-offset:2px}
  button.copy.done{background:var(--teal)}
  .flag{background:rgba(233,168,62,.1);border:1px solid var(--marigold);border-radius:12px;
    padding:12px 14px;font-size:13.5px;color:var(--cream);margin-top:10px}
  .flag b{color:var(--marigold)}
  .grid{display:flex;flex-direction:column;gap:16px}
  .card{margin:0;background:var(--panel);border:1px solid var(--line);border-radius:14px;overflow:hidden}
  .card img{display:block;width:100%;height:auto}
  .card figcaption{display:flex;align-items:center;justify-content:space-between;
    padding:10px 14px;font-size:13px}
  .card .num{font-weight:700;color:var(--cream)}
  .card .hint2{color:var(--dim)}
  footer{margin-top:34px;padding-top:16px;border-top:1px solid var(--line);
    color:var(--dim);font-size:13px}
  footer b{color:var(--marigold)}
  @media (prefers-reduced-motion:reduce){*{transition:none!important}}
</style>

<div class="wrap">
  <header>
    <span class="dot"></span><span>London Decides</span>
    <span class="plat">facebook &middot; instagram &middot; tiktok</span>
  </header>

  <h1>Crime is down. Violent crime is up. Both are true</h1>
  <p class="sub">6 slides, ready to post from your phone.</p>

  <section class="block">
    <h2>How to post</h2>
    <ol class="steps">
      <li><b>Long-press each slide</b> below &rarr; Save to Photos (all 6, in order).</li>
      <li><b>Facebook:</b> multi-photo upload &rarr; paste the caption &rarr; publish &rarr; <b>then paste the first comment</b>.</li>
      <li><b>TikTok:</b> Photo mode &rarr; slides 1&ndash;6 in order &rarr; paste title + caption.</li>
      <li><b>Instagram:</b> carousel &rarr; paste the IG caption. Link stays in bio.</li>
    </ol>
    <div class="flag"><b>The link never goes in a caption.</b> On Facebook it goes in the first comment; on TikTok and Instagram it lives in the bio only.</div>
  </section>

  <section class="block">
    <h2>Facebook caption <span class="hint">no link in it</span></h2>
    <div class="copybox"><p id="fb">${esc(fb)}</p></div>
    <button class="copy" data-copy-target="fb">Copy facebook caption</button>
  </section>

  <section class="block">
    <h2>First comment <span class="hint">paste right after publishing</span></h2>
    <div class="copybox"><p id="fc">${esc(fc)}</p></div>
    <button class="copy" data-copy-target="fc">Copy first comment</button>
  </section>

  <section class="block">
    <h2>TikTok title <span class="hint">the &quot;add a catchy title&quot; field</span></h2>
    <div class="copybox"><p id="tt-title">${esc(ttTitle)}</p></div>
    <button class="copy" data-copy-target="tt-title">Copy tiktok title</button>
  </section>

  <section class="block">
    <h2>TikTok caption</h2>
    <div class="copybox"><p id="tt">${esc(tt)}</p></div>
    <button class="copy" data-copy-target="tt">Copy tiktok caption</button>
  </section>

  <section class="block">
    <h2>Instagram caption <span class="hint">link in bio</span></h2>
    <div class="copybox"><p id="ig">${esc(ig)}</p></div>
    <button class="copy" data-copy-target="ig">Copy instagram caption</button>
  </section>

  <section class="block">
    <h2>The 6 slides <span class="hint">in order</span></h2>
    <div class="grid">
      ${[
        'The hook: crime down, violent crime up',
        '+19% — the same table, two stories',
        '$672M — one number, no line items',
        'So, the real question',
        'When a candidate talks about safety, ask',
        'CTA: Vote October 26',
      ].map((cap, i) => `<figure class="card">
        <img src="${img(i + 1)}" alt="Slide ${i + 1}: ${cap}" width="1080" height="1080">
        <figcaption><span class="num">Slide ${i + 1} of 6</span><span class="hint2">${cap}</span></figcaption>
      </figure>`).join('\n      ')}
    </div>
  </section>

  <footer>
    Built from <b>londondecides.ca/files/safety/</b> &middot; researched July 5, 2026 &middot; every number sourced on the page.
    Nonpartisan: evidence both ways, always.
  </footer>
</div>

<script>
  document.querySelectorAll('button.copy').forEach(btn => {
    btn.addEventListener('click', async () => {
      const el = document.getElementById(btn.dataset.copyTarget);
      const text = el.innerText;
      try { await navigator.clipboard.writeText(text); }
      catch (e) {
        const ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta);
        ta.select(); document.execCommand('copy'); ta.remove();
      }
      const old = btn.textContent;
      btn.textContent = 'Copied'; btn.classList.add('done');
      setTimeout(() => { btn.textContent = old; btn.classList.remove('done'); }, 1600);
    });
  });
</script>
`;

writeFileSync('safety-post-kit.html', html);
console.log('kit written:', (html.length / 1024).toFixed(0), 'KB');
