export function GameFrame({ src }) {
  return (
    <iframe
      title="TranquilFishing Prototype"
      src={src}
      className="game-frame"
      allow="fullscreen"
    />
  );
}
