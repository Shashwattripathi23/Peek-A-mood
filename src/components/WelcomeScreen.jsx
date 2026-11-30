import { useEffect, useRef, useState } from "react";
import { FEELINGS, feelingInfo } from "../lib/game.js";
import { DEMO_FEELINGS, HERO_SRC, LEVEL_SCENES, PROBLEMS, demoScene } from "../lib/scenes.js";

// Feelings that have a demo painting: known ones in list order, then any others.
const order = FEELINGS.map((f) => f.id);
const available = [...DEMO_FEELINGS]
  .sort((a, b) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99))
  .map(feelingInfo);

// The painting behind the peephole: images/hero.* if there is one. Otherwise a random demo painting,
// never a blind level, since every player plays all of those and the peephole would give them away.
const demoSrcs = DEMO_FEELINGS.map((f) => demoScene(f).src);
const heroSrc = HERO_SRC || (demoSrcs.length ? demoSrcs[Math.floor(Math.random() * demoSrcs.length)] : null);

/**
 * The landing painting: dimmed, with a sharp peephole that follows the pointer.
 * When the pointer is still (or on touch screens) the peephole wanders across the painting by itself.
 */
function Peephole({ children }) {
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cur = { x: 0, y: 0 }, aim = { x: 0, y: 0 };
    let lastMove = -1e9, raf = 0, started = false;
    const t0 = performance.now();

    const place = (x, y) => {
      el.style.setProperty("--x", `${x.toFixed(1)}px`);
      el.style.setProperty("--y", `${y.toFixed(1)}px`);
    };
    const wander = (now, r) => {
      const t = (now - t0) / 1000;
      return { x: r.width * (0.56 + 0.3 * Math.sin(t * 0.31)), y: r.height * (0.42 + 0.22 * Math.sin(t * 0.47 + 1.3)) };
    };
    const move = (e) => {
      const r = el.getBoundingClientRect();
      aim.x = e.clientX - r.left;
      aim.y = e.clientY - r.top;
      lastMove = performance.now();
    };
    const tick = (now) => {
      const r = el.getBoundingClientRect();
      if (now - lastMove > 2200) Object.assign(aim, wander(now, r));
      if (!started) { Object.assign(cur, aim); started = true; }
      cur.x += (aim.x - cur.x) * 0.14;
      cur.y += (aim.y - cur.y) * 0.14;
      place(cur.x, cur.y);
      raf = requestAnimationFrame(tick);
    };

    if (reduce) {
      const r = el.getBoundingClientRect();
      place(r.width * 0.66, r.height * 0.42);
      return undefined;
    }
    el.addEventListener("pointermove", move);
    raf = requestAnimationFrame(tick);
    return () => { el.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <header ref={ref} className={`hero${loaded ? " loaded" : ""}`}>
      {heroSrc && (
        <>
          <img className="hero-dim" src={heroSrc} alt="" draggable={false} onLoad={() => setLoaded(true)} />
          <img className="hero-peek" src={heroSrc} alt="" draggable={false} />
          <span className="hero-ring" aria-hidden="true" />
        </>
      )}
      <div className="hero-scrim" aria-hidden="true" />
      {children}
    </header>
  );
}

const two = (n) => String(n).padStart(2, "0");

export default function WelcomeScreen({ onPick }) {
  const blind = LEVEL_SCENES.length;
  const total = 1 + blind;
  return (
    <section className="landing">
      <Peephole>
        <div className="hero-top">
          <span>A game of looking closely</span>
          <span>{total} paintings</span>
        </div>
        <div className="hero-copy">
          <h1 className="hero-title">
            Peek<span className="title-join">-a-</span>Mood
          </h1>
          <p className="hero-sub">
            In every painting, one small thing feels the opposite of all the rest. <em>Look closer.</em>
          </p>
          <a className="hero-cta" href="#feelings">Choose a feeling <span aria-hidden="true">↓</span></a>
        </div>
        <p className="hero-credit">Oil on panel, after Pieter Bruegel the Elder</p>
      </Peephole>

      <section className="intro">
        <p className="intro-lead">
          Each painting is a crowd with one mood. Somewhere in it, a single small thing feels the <em>opposite</em>.
        </p>
        <ol className="steps">
          <li>
            <span className="step-n">01</span>
            <b>Choose a feeling.</b> It's the first thing you'll look for.
          </li>
          <li>
            <span className="step-n">02</span>
            <b>Find it in its opposite.</b> One tiny object, hidden in a crowd that feels the reverse. The magnifier helps.
          </li>
          <li>
            <span className="step-n">03</span>
            <b>Then look blind.</b>{" "}
            {blind > 0
              ? `In the next ${blind === 1 ? "painting" : `${blind} paintings`} nobody tells you what to find. Mark what doesn't belong and name what it makes you feel.`
              : "More paintings are on their way."}
          </li>
        </ol>
      </section>

      {/* Box editor (disabled)
      {import.meta.env.DEV && (
        <p className="note"><a href="?edit">Fix object boxes</a> (only visible while running npm run dev)</p>
      )} */}

      {(available.length === 0 || PROBLEMS.length > 0) && (
        <div className="problems">
          {available.length === 0 && <p>No practice paintings found. Add a demo image and its JSON to the images folder.</p>}
          {PROBLEMS.length > 0 && (
            <>
              <p>Some files in the images folder were skipped:</p>
              <ul>{PROBLEMS.map((p) => <li key={p}>{p}</li>)}</ul>
            </>
          )}
        </div>
      )}

      <section className="choose" id="feelings">
        <div className="choose-head">
          <h2 className="label">Choose a feeling</h2>
          <p className="muted">You'll look for it in the first painting.</p>
        </div>
        <ol className="feelings">
          {available.map((f, i) => (
            <li key={f.id}>
              <button type="button" className="feeling" style={{ "--c": f.color }} onClick={() => onPick(f)}>
                <span className="f-num">{two(i + 1)}</span>
                <span className="f-name">{f.name}</span>
                {f.line && <span className="f-line">{f.line}</span>}
                <span className="f-go" aria-hidden="true">→</span>
              </button>
            </li>
          ))}
        </ol>
      </section>

      <footer className="footer">
        <p>Paintings in the manner of Pieter Bruegel the Elder.</p>
        <p>We use Vercel Web Analytics to collect anonymous visit statistics, without cookies.</p>
      </footer>
    </section>
  );
}
