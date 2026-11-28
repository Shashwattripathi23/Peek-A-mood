import { feelingInfo } from "../lib/game.js";
import { SCENES, answerObjects, boxStyle, demoScene, isAnswer, objectById } from "../lib/scenes.js";
import { fmt } from "../lib/util.js";
import { FeelingName, TopBar } from "./Ornaments.jsx";
import SceneSummary from "./SceneSummary.jsx";
import { Pin } from "./SceneView.jsx";

const Verdict = ({ ok }) => <span className={ok ? "ok" : "no"}>{ok ? "Match" : "Different"}</span>;

/** Intended (baseline) answer vs the player's answer for every blind level. */
export default function ResultsScreen({ feeling, demo, answers, onRestart }) {
  const rows = answers.map((a) => {
    const scene = SCENES[a.sceneId];
    const selected = objectById(scene, a.selectedObjectId);
    return {
      a, scene, selected,
      hidden: answerObjects(scene),
      objectOk: isAnswer(scene, selected),
      feelingOk: a.matchedFeeling === a.intendedFeeling,
    };
  });
  const objects = rows.filter((r) => r.objectOk).length;
  const feelings = rows.filter((r) => r.feelingOk).length;
  const practice = demoScene(feeling.id);

  const download = () => {
    const data = { finishedAt: new Date().toISOString(), demo: { feeling: feeling.id, ...demo }, answers };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    Object.assign(document.createElement("a"), { href: url, download: "peek-a-mood-results.json" }).click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="screen">
      <TopBar right="Results" />
      <div className="screen-head">
        <p className="eyebrow">Results</p>
        <h1 className="page-title">What was hidden, and what you saw</h1>
      </div>

      <dl className="score">
        <div><dt>Hidden objects found</dt><dd>{objects}<small>/{rows.length}</small></dd></div>
        <div><dt>Feelings named</dt><dd>{feelings}<small>/{rows.length}</small></dd></div>
        <div><dt>Practice ({feeling.name.toLowerCase()})</dt><dd>{fmt(demo.ms)}</dd></div>
      </dl>

      {practice && (
        <article className="entry">
          <figure className="painting">
            <div className="frame">
              <div className="stage">
                <img src={practice.src} alt="Painting 1, practice" />
                {answerObjects(practice).map((o) => <div key={o.id} className="box intended" style={boxStyle(o.hit, 0.5)} />)}
              </div>
            </div>
            <figcaption><span className="key-hidden" /> hidden objects</figcaption>
          </figure>
          <div>
            <p className="eyebrow">Painting 1 · Practice</p>
            <p className="muted small">Found in {fmt(demo.ms)}, {demo.misses} {demo.misses === 1 ? "miss" : "misses"}{demo.hint ? ", with a hint" : ""}</p>
            <SceneSummary scene={practice} />
          </div>
        </article>
      )}

      {rows.map(({ a, scene, selected, hidden, objectOk, feelingOk }, i) => (
        <article className="entry" key={a.sceneId}>
          <figure className="painting">
            <div className="frame">
              <div className="stage">
                <img src={scene.src} alt={`Painting ${i + 2}`} />
                {hidden.map((o) => <div key={o.id} className="box intended" style={boxStyle(o.hit, 0.5)} />)}
                <Pin {...a.pin} />
              </div>
            </div>
            <figcaption><span className="key-hidden" /> hidden objects <span className="key-pin" /> your mark</figcaption>
          </figure>
          <div>
            <p className="eyebrow">Painting {i + 2}</p>
            <table className="ledger">
              <thead><tr><th scope="col"></th><th scope="col">Hidden</th><th scope="col">You</th><th scope="col"></th></tr></thead>
              <tbody>
                <tr>
                  <th scope="row">Object</th>
                  <td>{hidden.map((o) => o.label).join(", ")}</td>
                  <td>
                    {selected ? selected.label : <span className="muted">a spot with nothing hidden</span>}
                    {selected?.tag && !objectOk && <span className="muted"> ({selected.tag})</span>}
                  </td>
                  <td><Verdict ok={objectOk} /></td>
                </tr>
                <tr>
                  <th scope="row">Feeling</th>
                  <td><FeelingName feeling={feelingInfo(a.intendedFeeling)} /></td>
                  <td>
                    “{a.typedFeeling}”
                    <span className="muted"> {a.matchedFeeling ? `read as ${feelingInfo(a.matchedFeeling).name.toLowerCase()}` : "not recognised"}</span>
                  </td>
                  <td>{a.matchedFeeling ? <Verdict ok={feelingOk} /> : <span className="muted">–</span>}</td>
                </tr>
              </tbody>
            </table>
            <p className="muted small">Time: {fmt(a.ms)}</p>
            <SceneSummary scene={scene} />
          </div>
        </article>
      ))}

      <div className="row end">
        <button type="button" onClick={onRestart}>Play again</button>
        <button className="ghost" type="button" onClick={download}>Download results (JSON)</button>
      </div>
    </section>
  );
}
