function Blocks() {
  return Array.from({ length: 16 }, (_, i) => {
    const row = Math.floor(i / 4);
    const column = i % 4;
    const x = 240 + (column - row) * 51;
    const y = 114 + (column + row) * 30;
    return (
      <g key={i} transform={`translate(${x} ${y})`}>
        <path d="M0 28v74" opacity=".5" strokeDasharray="2 5" />
        <g
          className="block-unit"
          style={{ animationDelay: -(row * 0.75 + column * 1.2) + "s" }}
        >
          <path d="M0 0l44 26v51l-44 26-44-26V26Z" fill="var(--color-paper)" />
          <path d="M-44 26 0 52l44-26M0 52v51" />
          <path
            d="M-44 26 0 52v51l-44-26Z"
            fill="currentColor"
            fillOpacity=".16"
          />
        </g>
      </g>
    );
  });
}

function Flight() {
  return (
    <>
      <path
        className="trail"
        strokeDasharray="5 8"
        strokeWidth="1.7"
        d="M-4 333C141 414 324 267 238 218C168 178 118 370 354 170"
      />
      <g className="plane" strokeWidth="2">
        <path d="M338 132 458 73 418 191 388 151 367 175 371 145Z" />
        <path
          d="M371 145 458 73 388 151 367 175Z"
          fill="currentColor"
          fillOpacity=".26"
        />
      </g>
    </>
  );
}

function Rosette() {
  return (
    <g className="rosette">
      {Array.from({ length: 28 }, (_, i) => (
        <ellipse
          key={i}
          cx="240"
          cy="153"
          rx="69"
          ry="129"
          transform={`rotate(${(360 * i) / 28} 240 220)`}
        />
      ))}
    </g>
  );
}

const illustrations = { projects: Blocks, blogs: Flight, sketches: Rosette };

export function PageArt({ page }: { page: keyof typeof illustrations }) {
  const Illustration = illustrations[page];
  return (
    <svg
      className="page-art"
      data-art={page}
      viewBox="0 0 480 440"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <Illustration />
    </svg>
  );
}
