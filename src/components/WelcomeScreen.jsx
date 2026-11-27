import { FEELINGS } from "../lib/game.js";
import { LEVEL_SCENES, PROBLEMS, demoScene } from "../lib/scenes.js";

export default function WelcomeScreen({ onPick }) {
  const total = 1 + LEVEL_SCENES.length;
  const none = !FEELINGS.some((f) => demoScene(f.id));
  return (
    <section>
      <h1>Peek-a-mood</h1>
      <p className="lede">
        Choose one feeling. In the first painting you'll hunt for the small, quiet object that stands for it, hidden in
        a scene whose mood says the opposite.
        {LEVEL_SCENES.length > 0 &&
          ` Then come ${LEVEL_SCENES.length} more paintings where you won't be told what to look for. ${total} levels in all.`}
      </p>
      {none && <p className="err">No demo paintings found. Add demo-&lt;feeling&gt;.png and .json files to the images folder.</p>}
      {PROBLEMS.length > 0 && (
        <div className="err">
          <p style={{ margin: 0 }}>Some files in the images folder were skipped:</p>
          <ul>{PROBLEMS.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      )}
      <div className="feelings">
        {FEELINGS.map((f) => {
          const ready = Boolean(demoScene(f.id));
          return (
            <button key={f.id} type="button" className="feeling" style={{ "--c": f.color }} disabled={!ready} onClick={() => onPick(f)}>
              <span className="glyph" aria-hidden="true">{f.glyph}</span>
              <span className="fname">{f.name}</span>
              <span className="fline">{ready ? f.line : "Painting not added yet."}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
