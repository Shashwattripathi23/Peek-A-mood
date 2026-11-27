import { useState } from "react";

/**
 * The painting with zoom controls. Clicks are reported as percent coordinates, so nothing on the
 * image reacts to hover and the hidden objects can't be found by sweeping the mouse.
 */
export default function SceneView({ scene, onPick, children }) {
  const [zoom, setZoom] = useState(1);

  const click = (e) => {
    if (!onPick) return;
    const r = e.currentTarget.getBoundingClientRect();
    onPick(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100);
  };

  return (
    <div>
      <div className="row zoom" role="group" aria-label="Zoom">
        <span className="note">Zoom</span>
        {[1, 2, 3].map((z) => (
          <button key={z} type="button" className={z === zoom ? "" : "ghost"} aria-pressed={z === zoom} onClick={() => setZoom(z)}>
            {z}×
          </button>
        ))}
      </div>
      <div className="viewport">
        <div className={`stage${onPick ? " pickable" : ""}`} style={{ width: `${zoom * 100}%` }} onClick={click}>
          <img src={scene.src} alt="A crowded village painted in the manner of Bruegel" draggable={false} />
          {children}
        </div>
      </div>
    </div>
  );
}

export const Pin = ({ x, y }) => <span className="pin" style={{ left: `${x}%`, top: `${y}%` }} aria-hidden="true" />;
