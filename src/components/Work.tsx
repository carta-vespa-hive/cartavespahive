import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "../projects";
import { Duck, DuckDemo } from "./Duck";

export function GridIcon() {
  return (
    <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z" />
    </svg>
  );
}

function CaseStudy({ project, close }: { project: Project; close: () => void }) {
  const [index, select] = useState(0);
  const [zoom, enlarge] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const { name, plates, kind, question, approach, id } = project;
  const current = plates[index];
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  function go(i: number) {
    enlarge(false);
    select((i + plates.length) % plates.length);
  }
  const tool = id === "foundry" || id === "vespa";

  return (
    <dialog
      aria-labelledby="case-title"
      ref={dialog}
      className="case"
      onCancel={(event) => {
        event.preventDefault();
        if (zoom) enlarge(false);
        else close();
      }}
      onClick={(event) => {
        if (event.target === dialog.current) close();
      }}
      onKeyDown={(event) => {
        if (plates.length < 2) return;
        if (event.key === "ArrowRight") go(index + 1);
        if (event.key === "ArrowLeft") go(index - 1);
      }}
    >
      <div className="case-body">
        <button className="close" aria-label="Close project" onClick={close}>
          <span className="plus" />
        </button>
        {id === "duck" ? (
          <DuckDemo />
        ) : (
          <div className="case-art">
            <div className="case-stage" key={current.src}>
              <button
                className="case-image"
                aria-label={zoom ? "Fit artwork" : "Enlarge artwork"}
                aria-pressed={zoom}
                onClick={() => enlarge(!zoom)}
              >
                <img src={current.src} alt={current.alt} />
              </button>
            </div>
            <div className="plates">
              {plates.length > 1 && (
                <div className="thumbs">
                  {plates.map((item, i) => (
                    <button
                      key={item.src}
                      aria-pressed={index === i}
                      onClick={() => go(i)}
                      aria-label={"View " + item.alt}
                    >
                      <img src={item.src} alt="" />
                    </button>
                  ))}
                </div>
              )}
              <button className="zoom-toggle" onClick={() => enlarge(!zoom)}>
                {zoom ? "Fit" : "Zoom"}
              </button>
            </div>
          </div>
        )}
        <div className="case-copy">
          <p className="mono">{kind}</p>
          <h3 id="case-title">{name}</h3>
          <h4>{question}</h4>
          <p>{approach}</p>
          <p className="caption" aria-live="polite">
            {current.detail}
          </p>
          <a className="text-link" href={tool ? "#tool" : "#contact"} onClick={close}>
            {tool ? "Try the Diagram Foundry" : "Discuss a similar project"}
          </a>
        </div>
      </div>
    </dialog>
  );
}

export function Work() {
  const [list, toggle] = useState(false);
  const [project, open] = useState<Project | undefined>();
  return (
    <section id="work" className="work wrap" aria-labelledby="work-title">
      <div className="work-heading">
        <h2 id="work-title">
          Selected work<sup>({projects.length})</sup>
        </h2>
        <div className="views" role="group" aria-label="Portfolio layout">
          <button aria-pressed={!list} onClick={() => toggle(false)}>
            <GridIcon />
            Grid
          </button>
          <button aria-pressed={list} onClick={() => toggle(true)}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="M1 3h14M1 8h14M1 13h14" />
            </svg>
            Index
          </button>
        </div>
      </div>
      <div className={list ? "works as-list" : "works"}>
        {projects.map((item) => (
          <article key={item.id} id={item.id} className="project">
            <button
              className="open-project"
              onClick={() => open(item)}
              aria-label={"View " + item.name}
              aria-haspopup="dialog"
            >
              <span className="preview">
                {item.id === "duck" ? (
                  <Duck />
                ) : (
                  <img alt={item.plates[0].alt} src={item.plates[0].src} loading="lazy" />
                )}
              </span>
              <span className="project-name">{item.name}</span>
              <span className="field">{item.field}</span>
              <span className="plus" aria-hidden="true" />
            </button>
          </article>
        ))}
      </div>
      {project && <CaseStudy project={project} close={() => open(undefined)} />}
    </section>
  );
}
