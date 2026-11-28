/** Small pieces shared by the game screens. */

export const TopBar = ({ right }) => (
  <header className="topbar">
    <span className="wordmark">Peek-a-Mood</span>
    <span>{right}</span>
  </header>
);

/** A feeling's name in its own pigment. */
export const FeelingName = ({ feeling }) => (
  <span className="fname" style={{ "--c": feeling.color }}>{feeling.name.toLowerCase()}</span>
);
