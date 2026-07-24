import logo from "@/assets/logo.png";

/* 3x3 grid: each tile is a clipped part of the logo - "pattern" extracted from the box */
const TILES = [
  { clip: "polygon(0 0, 33.33% 0, 33.33% 33.33%, 0 33.33%)", delay: 0 },
  { clip: "polygon(33.33% 0, 66.66% 0, 66.66% 33.33%, 33.33% 33.33%)", delay: 0.05 },
  { clip: "polygon(66.66% 0, 100% 0, 100% 33.33%, 66.66% 33.33%)", delay: 0.1 },
  { clip: "polygon(0 33.33%, 33.33% 33.33%, 33.33% 66.66%, 0 66.66%)", delay: 0.04 },
  { clip: "polygon(33.33% 33.33%, 66.66% 33.33%, 66.66% 66.66%, 33.33% 66.66%)", delay: 0.08 },
  { clip: "polygon(66.66% 33.33%, 100% 33.33%, 100% 66.66%, 66.66% 66.66%)", delay: 0.12 },
  { clip: "polygon(0 66.66%, 33.33% 66.66%, 33.33% 100%, 0 100%)", delay: 0.08 },
  { clip: "polygon(33.33% 66.66%, 66.66% 66.66%, 66.66% 100%, 33.33% 100%)", delay: 0.12 },
  { clip: "polygon(66.66% 66.66%, 100% 66.66%, 100% 100%, 66.66% 100%)", delay: 0.16 },
];

export const Preloader = () => (
  <div className="preloader-screen" role="status" aria-label="Loading">
    <div className="preloader-pattern-box">
      {TILES.map((tile, i) => (
        <div
          key={i}
          className="preloader-tile"
          style={{
            backgroundImage: `url(${logo})`,
            clipPath: tile.clip,
            WebkitClipPath: tile.clip,
            animationDelay: `${tile.delay}s`,
          }}
          aria-hidden
        />
      ))}
    </div>
  </div>
);
