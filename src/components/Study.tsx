import { useState, useRef, type CSSProperties, type PointerEvent } from "react";
import { vespaDrawing, vespaRender } from "../projects";

const notes = [
  {
    x: 23,
    y: 24,
    name: "Wing membrane",
    text: "Fine ribs divide the wing into small panes. Each catches a different color, making the surface look thin enough to lift.",
  },
  {
    x: 77,
    y: 31,
    name: "Segmented shell",
    text: "Opaque black bands frame the orange windows. The stripes still read as a wasp from a distance, while the gears reward a closer look.",
  },
  {
    x: 40,
    y: 44,
    name: "Wing joint",
    text: "Tiny circular pivots sit where the veins meet the body. They give the glass wings a convincing point of rotation.",
  },
];

export function Study() {
  const [line, setLine] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const pins = useRef<(HTMLButtonElement | null)[]>([]);
  const note = active == null ? null : notes[active];

  function reveal(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || note) return;
    const el = event.currentTarget;
    const bounds = el.getBoundingClientRect();
    el.style.setProperty("--lens-x", event.clientX - bounds.left + "px");
    el.style.setProperty("--lens-y", event.clientY - bounds.top + "px");
    el.classList.toggle("revealing", !(event.target as Element).closest("button"));
  }

  function reset() {
    const trigger = active !== null ? pins.current[active] : null;
    setActive(null);
    requestAnimationFrame(() => trigger?.focus({ preventScroll: true }));
  }

  return (
    <figure
      className="study"
      aria-label="Vespa Mechanica interactive concept study"
      onKeyDown={(event) => {
        if (event.key === "Escape") reset();
      }}
    >
      <div
        className={"specimen" + (note ? " inspecting" : "")}
        onPointerMove={reveal}
        onPointerLeave={(event) => event.currentTarget.classList.remove("revealing")}
        style={note ? ({ "--x": note.x + "%", "--y": note.y + "%" } as CSSProperties) : undefined}
      >
        <div className="art-stack">
          <div className="artwork" data-line={line}>
            <img
              src={vespaRender.src}
              alt={vespaRender.alt}
              aria-hidden={line}
              width="1402"
              height="1122"
              fetchPriority="high"
              draggable={false}
            />
            <img
              src={vespaDrawing.src}
              alt={vespaDrawing.alt}
              aria-hidden={!line}
              width="1402"
              height="1122"
              draggable={false}
            />
          </div>
          <div className="lens" aria-hidden="true">
            <img src={line ? vespaRender.src : vespaDrawing.src} alt="" draggable={false} />
          </div>
        </div>
        <div className="registration" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        {notes.map(({ x, y, name }, i) => (
          <button
            className="pin"
            key={name}
            style={{ left: x + "%", top: y + "%" }}
            ref={(el) => {
              pins.current[i] = el;
            }}
            tabIndex={note ? -1 : 0}
            aria-label={"Inspect " + name.toLowerCase()}
            aria-expanded={active === i}
            onClick={() => setActive(i)}
          >
            <span aria-hidden="true" className="plus" />
          </button>
        ))}
        {note && (
          <div className="detail-overlay">
            <button className="close" aria-label="Close detail" onClick={reset} autoFocus>
              <span className="plus" />
            </button>
            <div className="note">
              <div aria-live="polite">
                <h3>{note.name}</h3>
                <p>{note.text}</p>
              </div>
              <button className="next-detail" onClick={() => setActive(((active ?? 0) + 1) % notes.length)}>
                Next detail
              </button>
            </div>
          </div>
        )}
      </div>
      <figcaption>
        <span className="study-name">Vespa Mechanica</span>
        <div className="switch" role="group" aria-label="Study view">
          <button aria-pressed={!line} onClick={() => setLine(false)}>
            <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
              <circle cx="8" cy="8" r="6.5" stroke="currentColor" fill="none" />
              <path d="M8 1.5a6.5 6.5 0 010 13z" />
            </svg>
            Render
          </button>
          <button aria-pressed={line} onClick={() => setLine(true)}>
            <svg
              width="15"
              height="15"
              viewBox="0 0 16 16"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="8" cy="8" r="6.5" />
              <ellipse cx="8" cy="8" rx="3.2" ry="6.5" />
              <path d="M1.5 8h13M3.2 4.3q4.8 2 9.6 0M3.2 11.7q4.8-2 9.6 0" />
            </svg>
            Linework
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
