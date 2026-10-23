export default function Monogram({ size = 44 }) {
  return (
    <span className="monogram" style={{ width: size, height: size, fontSize: size * 0.46 }} aria-hidden="true">
      <span>S</span><span>F</span>
    </span>
  );
}
