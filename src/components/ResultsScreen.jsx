import { feelingById } from "../lib/game.js";
import { SCENES, boxStyle, intendedObject, objectById } from "../lib/scenes.js";
import { fmt } from "../lib/util.js";
import { Pin } from "./SceneView.jsx";

const fname = (id) => (id ? feelingById[id].name : "no feeling");
const Mark = ({ ok }) => <b className={ok ? "ok" : "no"}>{ok ? "✓ Match" : "✗ Different"}</b>;

/** Intended (baseline) answer vs the player's answer for every blind level. */
export default function ResultsScreen({ feeling, demo, answers, onRestart }) {
  const rows = answers.map((a) => {
    const scene = SCENES[a.sceneId];
    const selected = objectById(scene, a.selectedObjectId);
    return { a, scene, intended: intendedObject(scene), selected, objectOk: a.selectedObjectId === a.intendedObjectId, feelingOk: a.matchedFeeling === a.intendedFeeling };
  });
  const objects = rows.filter((r) => r.objectOk).length;
  const feelings = rows.filter((r) => r.feelingOk).length;

  const download = () => {
    const data = { finishedAt: new Date().toISOString(), demo: { feeling: feeling.id, ...demo }, answers };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    Object.assign(document.createElement("a"), { href: url, download: "peek-a-mood-results.json" }).click();
    URL.revokeObjectURL(url);
  };

  return (
    <section>
      <h1 style={{ fontSize: "clamp(2rem,5vw,3rem)" }}>Your results</h1>
      <p className="lede">
        Each painting hid one feeling that went against its overall mood. Here is what was hidden, and what you saw.
      </p>
      <div className="card summary">
        <p className="stat">Hidden object found <b>{objects} of {rows.length}</b></p>
        <p className="stat">Hidden feeling named <b>{feelings} of {rows.length}</b></p>
        <p className="stat">Demo ({feeling.name.toLowerCase()}) found in <b>{fmt(demo.ms)}</b></p>
      </div>

      {rows.map(({ a, scene, intended, selected, objectOk, feelingOk }, i) => (
        <article className="result" key={a.sceneId}>
          <div className="stage thumb">
            <img src={scene.src} alt={`Painting for level ${i + 2}`} />
            <div className="box intended" style={boxStyle(intended.hit, 0.5)} />
            <Pin {...a.pin} />
          </div>
          <div>
            <h2>Level {i + 2}</h2>
            <table>
              <thead><tr><th></th><th>Intended</th><th>You</th><th></th></tr></thead>
              <tbody>
                <tr>
                  <th scope="row">Object</th>
                  <td>{intended.label}</td>
                  <td>{selected ? selected.label : "a spot with no hidden object"}</td>
                  <td><Mark ok={objectOk} /></td>
                </tr>
                <tr>
                  <th scope="row">Feeling</th>
                  <td>{fname(a.intendedFeeling)}</td>
                  <td>
                    “{a.typedFeeling}”
                    <span className="note"> {a.matchedFeeling ? `read as ${fname(a.matchedFeeling).toLowerCase()}` : "unmatched"}</span>
                  </td>
                  <td>{a.matchedFeeling ? <Mark ok={feelingOk} /> : <span className="note">Not recognised</span>}</td>
                </tr>
              </tbody>
            </table>
            <p className="note">
              Time {fmt(a.ms)}.{" "}
              {selected && !objectOk && selected.feeling && `The object you picked was tagged ${fname(selected.feeling).toLowerCase()}.`}
            </p>
          </div>
        </article>
      ))}
      <p className="note"><span className="legend gold" /> intended object <span className="legend pin-key" /> your marker</p>
      <div className="row" style={{ marginTop: 14 }}>
        <button type="button" onClick={onRestart}>Play again</button>
        <button className="ghost" type="button" onClick={download}>Download results (JSON)</button>
      </div>
    </section>
  );
}
