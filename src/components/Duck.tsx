import { useState } from "react";

const pieces = [
  { name: "tail", color: "#b8512c", path: "M341 188l72 38v52l-72-38Z", dx: 71, dy: -16 },
  { name: "foot", color: "#f69d16", path: "M260 307v34l-45 23h81l28-15v-42Z", dx: 5, dy: 57 },
  { name: "body", color: "#e04851", path: "M144 190l109-66 119 68v85l-83 50H211l-67-42Z", dx: 21, dy: 4 },
  {
    name: "head",
    color: "#fc686a",
    path: "M115 91l65-38 66 38v100l-102 63v-78l-17-10v-54Z",
    dx: -34,
    dy: -48,
  },
  { name: "beak", color: "#ffcc32", path: "M61 169l86-52 43 25-86 52Z", dx: -54, dy: 12 },
  {
    name: "eye",
    color: "#2d2321",
    path: "M195 111a17 17 0 1 1-34 0 17 17 0 1 1 34 0M177 105a4 4 0 1 0-8 0 4 4 0 1 0 8 0",
    dx: -105,
    dy: -70,
  },
  { name: "wing", color: "#ff806b", path: "M224 222l95-56 80 47v69l-80-46-95 56Z", dx: 28, dy: 65 },
];

export function Duck({ spread = 0 }: { spread?: number }) {
  return (
    <svg
      className="duck"
      viewBox="-24 -8 540 455"
      role="img"
      aria-label="Geometric duck made of seven movable pieces"
    >
      {pieces.map(({ name, color, path, dx, dy }) => (
        <path
          key={name}
          d={path}
          fill={color}
          stroke={color}
          strokeWidth="6"
          strokeLinejoin="round"
          fillRule="evenodd"
          transform={`translate(${(dx * spread) / 100} ${(dy * spread) / 100})`}
        />
      ))}
    </svg>
  );
}

export function DuckDemo() {
  const [spread, change] = useState(0);
  return (
    <div className="case-art duck-demo">
      <div className="case-stage">
        <Duck spread={spread} />
      </div>
      <div className="duck-controls">
        <button onClick={() => change(0)}>Assemble</button>
        <input
          type="range"
          aria-label="Separate the duck pieces"
          min={0}
          max={100}
          value={spread}
          onChange={(e) => change(e.target.valueAsNumber)}
        />
        <button onClick={() => change(100)}>Separate</button>
      </div>
    </div>
  );
}
