import { useState } from "react";

const MAG = 2.6; // magnifier power
const R = 95; // magnifier radius in px (matches .loupe in CSS)

/**
 * The painting, with zoom controls and a magnifier that follows the mouse.
 * Clicks are reported as percent coordinates. Nothing on the image reacts to hover, so the hidden
 * objects can't be found by sweeping the mouse.
 */
export default function SceneView({ scene, onPick, children }) {
  const [zoom, setZoom] = useState(1);
  const [lens, setLens] = useState(true);
  const [at, setAt] = useState(null);

  const click = (e) => {
    if (!onPick) return;
    const r = e.currentTarget.getBoundingClientRect();
    onPick(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100);
  };

  const move = (e) => {
    if (!lens || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    setAt({ x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height });
  };

  return (
    <figure className="painting">
      <div className="tools">
        <button type="button" className={`tool${lens ? " on" : ""}`} aria-pressed={lens} onClick={() => setLens((l) => !l)}>
          Magnifier {lens ? "on" : "off"}
        </button>
        <span className="zoom" role="group" aria-label="Zoom">
          <span className="tool-label">Zoom</span>
          {[1, 2, 3].map((z) => (
            <button key={z} type="button" className={`tool${z === zoom ? " on" : ""}`} aria-pressed={z === zoom} onClick={() => setZoom(z)}>
              {z}×
            </button>
          ))}
        </span>
      </div>
      <div className="frame">
        <div className="viewport">
          <div
            className={`stage${onPick ? " pickable" : ""}${lens ? " lensed" : ""}`}
            style={{ width: `${zoom * 100}%` }}
            onClick={click}
            onPointerMove={move}
            onPointerLeave={() => setAt(null)}
          >
            <img src={scene.src} alt="A crowded village painted in the manner of Bruegel" draggable={false} />
            {children}
            {lens && at && (
              <div
                className="loupe"
                aria-hidden="true"
                style={{
                  left: at.x,
                  top: at.y,
                  backgroundImage: `url("${scene.src}")`,
                  backgroundSize: `${at.w * MAG}px ${at.h * MAG}px`,
                  backgroundPosition: `${R - at.x * MAG}px ${R - at.y * MAG}px`,
                }}
              />
            )}
          </div>
        </div>
      </div>
    </figure>
  );
}

/** Where the player clicked. */
export const Pin = ({ x, y }) => <span className="pin" style={{ left: `${x}%`, top: `${y}%` }} aria-hidden="true" />;
