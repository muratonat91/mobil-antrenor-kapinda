import { Activity, Dumbbell, HeartPulse, Sparkles } from 'lucide-react';
import { Bolum } from '../ui/bolum.jsx';
import { UZMANLIKLAR } from '../veri.js';

const IKONLAR = { fonksiyonel: Dumbbell, kilo: HeartPulse, pilates: Sparkles, kas: Activity };
/* Asimetrik ızgara: her kart farklı genişlikte ve kaydırmada */
const BICIM = [
  'kart-neon lg:col-span-8',
  'kart-cerceve lg:col-span-4 lg:mt-20',
  'kart-cerceve lg:col-span-4',
  'kose-kes border border-cizgi bg-yuzey lg:col-span-8 lg:mt-3',
];

export default function Uzmanlik() {
  return (
    <Bolum id="uzmanlik" baslik={<>Uzmanlık<br />Alanları</>} metin="Hedefine en uygun uzmanlık alanını seç, gelişimi hisset.">
      <div className="grid gap-4 lg:grid-cols-12 lg:items-start lg:gap-5">
        {UZMANLIKLAR.map((u, i) => {
          const Ikon = IKONLAR[u.ikon] || Dumbbell;
          const neon = i === 0;
          return (
            <article key={u.ad} className={`p-7 md:p-9 ${BICIM[i]}`}>
              <div className={`mb-8 inline-grid size-12 place-items-center ${neon ? 'bg-vurgu-yazi text-vurgu' : 'bg-vurgu text-vurgu-yazi'}`}>
                <Ikon size={24} aria-hidden />
              </div>
              <h3 className={`font-baslik font-black italic leading-[.95] ${neon ? 'text-3xl md:text-5xl' : 'text-2xl md:text-3xl'}`}>{u.ad}</h3>
              <p className={`mt-4 max-w-[34rem] text-lg ${neon ? '' : 'text-yazi-2'}`}>{u.metin}</p>
            </article>
          );
        })}
      </div>
    </Bolum>
  );
}
