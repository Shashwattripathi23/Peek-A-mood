import { feelingInfo } from "../lib/game.js";
import { FeelingName } from "./Ornaments.jsx";

/** A short write-up of one painting: its overall mood, and how each hidden object shows its feeling. */
export default function SceneSummary({ scene }) {
  const intended = feelingInfo(scene.intendedFeeling);
  return (
    <div className="summary">
      <p className="summary-lead">
        {scene.tone ? <>The painting is full of <em>{scene.tone}</em>; </> : <>Around the hidden objects, the painting feels the opposite; </>}
        the hidden feeling is <FeelingName feeling={intended} />.
        {scene.description && <> {scene.description}</>}
      </p>
      <ul className="summary-objects">
        {scene.objects.map((o) => {
          const f = o.feeling ? feelingInfo(o.feeling) : null;
          const answer = o.feeling === scene.intendedFeeling;
          return (
            <li key={o.id} className={answer ? "" : "other"}>
              <span className="so-name">
                {o.label}
                {f ? <> · <FeelingName feeling={f} />{o.tag && o.tag !== o.feeling && <span className="muted"> ({o.tag})</span>}</> : null}
                {!answer && <span className="muted"> · a different feeling</span>}
              </span>
              {o.meaning && <span className="so-text">{o.meaning}</span>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
