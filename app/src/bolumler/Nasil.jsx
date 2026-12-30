import { Adimlar, Bolum } from '../ui/bolum.jsx';
import { ADIMLAR } from '../veri.js';

export default function Nasil() {
  return (
    <Bolum id="nasil-calisir" baslik="Nasıl İşler?" metin="Üç adımda seyyar antrenman sürecin başlasın.">
      <div className="adim-saha border-t-2 border-vurgu pt-9">
        <Adimlar ogeler={ADIMLAR} />
      </div>
    </Bolum>
  );
}
