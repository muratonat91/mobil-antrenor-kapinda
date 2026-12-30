import { Bolum, Foto, Liste } from '../ui/bolum.jsx';
import { FOTO } from '../fotolar.js';
import { EKIPMAN } from '../veri.js';

export default function Ekipman() {
  return (
    <Bolum
      id="ekipman"
      zemin="yuzey"
      baslik="Ekipman Çantada."
      metin="Antrenör, seans öncesinde profesyonel spor çantasındaki tam donanımlı ekipmanlarla kapına gelir."
    >
      <div className="grid gap-10 lg:grid-cols-[.78fr_1.22fr] lg:gap-14">
        <figure className="foto-cerceve foto-kes-ters aspect-[3/4] max-lg:aspect-[16/10] max-lg:max-h-80 lg:sticky lg:top-24 lg:self-start">
          <Foto foto={FOTO[3]} />
        </figure>
        <div className="ekipman-liste">
          <Liste ogeler={EKIPMAN} />
        </div>
      </div>
    </Bolum>
  );
}
