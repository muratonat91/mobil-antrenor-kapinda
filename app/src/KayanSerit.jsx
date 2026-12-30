/** Sitenin imza bandı: egik neon serit, kesintisiz akar. */
export default function KayanSerit({ kelimeler = [] }) {
  const iz = (
    <div className="kayan-iz">
      {kelimeler.map((k) => (
        <span key={k} className="kayan-kelime">
          {k}
          <span className="kayan-isaret" aria-hidden />
        </span>
      ))}
    </div>
  );
  return (
    <div className="serit-vurgu" aria-hidden="true">
      <div className="serit-vurgu-ic">{iz}{iz}</div>
    </div>
  );
}
