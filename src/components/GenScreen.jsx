import { LEVELS } from "../lib/game.js";

export default function GenScreen({ level, feeling, prompt, status, error, onRetry, onBack }) {
  return (
    <section>
      <h2>Painting level {level + 1} of {LEVELS.length}…</h2>
      <p className="lede">
        A fixed Bruegel style block stays the same every time. This level is set in {LEVELS[level].setting}, with all
        seven feelings hidden in the crowd. You are looking for {feeling.name.toLowerCase()}.
      </p>
      <div className="card">
        <div className="prompt">{prompt}</div>
        {!error && <div className="bar"><i className="indeterminate" /></div>}
        <div id="status" aria-live="polite">{error ? "" : status}</div>
        {error && (
          <>
            <p className="err">{error}</p>
            <div className="row">
              <button type="button" onClick={onRetry}>Try again</button>
              <button className="ghost" type="button" onClick={onBack}>Choose another feeling</button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
