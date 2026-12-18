import { useState } from "react";
import { BlueprintEditor } from "./BlueprintEditor";
import type { BlueprintDocument } from "../lib/blueprint";
import { vespaDrawing } from "../projects";

const example: BlueprintDocument = {
  schema: "cvh-blueprint",
  version: "1.0",
  truth: {
    system: {
      id: "vespa",
      name: "Vespa wing assembly",
      purpose: "Imagine how a mechanical wasp could move its wings.",
    },
    components: [
      { id: "motor", name: "Motor", label: "Drives the shaft", evidenceIds: ["design"] },
      { id: "pivot", name: "Pivot", label: "Rotates at the wing root", evidenceIds: ["design"] },
      { id: "wing", name: "Wing", label: "Sweeps through the air", evidenceIds: ["design"] },
    ],
    relationships: [
      {
        id: "drive",
        fromComponentId: "motor",
        toComponentId: "pivot",
        label: "Turns",
        evidenceIds: ["design"],
      },
      {
        id: "motion",
        fromComponentId: "pivot",
        toComponentId: "wing",
        label: "Tilts",
        evidenceIds: ["design"],
      },
    ],
    evidence: [
      {
        id: "design",
        kind: "assumption",
        statement: "This imagined mechanism illustrates the connections in the Vespa Mechanica concept.",
      },
    ],
  },
  view: {
    componentPositions: { motor: { x: 50, y: 360 }, pivot: { x: 370, y: 205 }, wing: { x: 690, y: 50 } },
  },
};

export function Foundry() {
  const [mode, change] = useState<"sample" | "custom">("sample");
  return (
    <section id="tool" className="foundry" aria-labelledby="foundry-title">
      <div className="wrap">
        <div className="tool-intro">
          <div>
            <p className="tag mono">Interactive tool</p>
            <h2 id="foundry-title">Diagram Foundry</h2>
            <p>
              Take the wasp’s wing assembly apart or map your own system. Drag parts, describe their
              connections and download the blueprint as JSON.
            </p>
          </div>
          <div className="tool-wing">
            <img src={vespaDrawing.src} alt="" loading="lazy" />
          </div>
        </div>
        <details className="tool-disclosure">
          <summary>
            <span className="when-closed">Open the blueprint workbench</span>
            <span className="when-open">Close the blueprint workbench</span>
            <span className="plus" />
          </summary>
          <div className="tool-bar">
            <div className="switch" role="group" aria-label="Choose a blueprint">
              <button aria-pressed={mode === "sample"} onClick={() => change("sample")}>
                Wasp example
              </button>
              <button aria-pressed={mode === "custom"} onClick={() => change("custom")}>
                My blueprint
              </button>
            </div>
            <p>Edits last until you reload. Download to keep a copy.</p>
          </div>
          <div hidden={mode !== "sample"}>
            <BlueprintEditor initialDocument={example} />
          </div>
          <div hidden={mode !== "custom"}>
            <BlueprintEditor />
          </div>
        </details>
      </div>
    </section>
  );
}
