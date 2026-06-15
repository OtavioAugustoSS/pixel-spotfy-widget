// Sigilos de canto barrocos (4 cantos).
export default function Corners() {
  return (
    <>
      {(["tl", "tr", "bl", "br"] as const).map((p) => (
        <span key={p} className={"elo-corner " + p}>
          <i />
        </span>
      ))}
    </>
  );
}
