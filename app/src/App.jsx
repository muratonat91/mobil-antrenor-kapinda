import { ArrowDown, Zap } from 'lucide-react';
import { Acilis, AltBilgi, Foto, UstMenu } from './ui/bolum.jsx';
import { Dugme } from './ui/index.jsx';
import KayanSerit from './KayanSerit.jsx';
import Uzmanlik from './bolumler/Uzmanlik.jsx';
import Ekipman from './bolumler/Ekipman.jsx';
import Nasil from './bolumler/Nasil.jsx';
import Saha from './bolumler/Saha.jsx';
import Sorular from './bolumler/Sorular.jsx';
import Teklif from './bolumler/Teklif.jsx';
import { FOTO } from './fotolar.js';
import { SERIT } from './veri.js';

const BAGLAR = [
  ['#uzmanlik', 'Uzmanlıklar'],
  ['#ekipman', 'Ekipman'],
  ['#nasil-calisir', 'Nasıl\u00a0işler'],
  ['#sorular', 'Sorular'],
];

export default function App() {
  return (
    <div>
      <UstMenu
        ad={<span className="text-[.95rem] italic sm:text-xl lg:text-2xl"><span className="hidden lg:inline">Mobil </span>Antrenör<span className="text-vurgu">.</span></span>}
        simge={<Zap className="size-8 shrink-0 fill-vurgu text-vurgu max-lg:hidden" aria-hidden />}
        baglar={BAGLAR}
        eylem={<Dugme href="#teklif" className="dugme-kes max-md:min-h-11">Teklif al</Dugme>}
      />

      <main>
        <div className="saha-zemin">
          <Acilis
            duzen="yan"
            baslik={<>Antrenör<br />Kapında<span className="text-vurgu">!</span></>}
            metin="Evde, parkta veya açık alanda kişiye özel birebir spor ve fitness eğitimi. Seyyar antrenör, tam donanımlı ekipmanıyla kapına gelir."
            eylem={<>
              <Dugme buyuk href="#teklif" ikon={ArrowDown} className="dugme-kes">Hemen başla</Dugme>
              <Dugme tur="cerceve" buyuk href="#uzmanlik" className="font-baslik font-black italic">Keşfet</Dugme>
            </>}
            not="Kişiye özel birebir seanslar; evde, parkta veya açık alanda"
          >
            <div className="relative mx-auto w-full max-w-[31rem] pb-16">
              <figure className="foto-cerceve foto-kes aspect-[4/3] w-full rotate-[1.4deg] border border-cizgi shadow-kart">
                <Foto foto={FOTO[0]} oncelik />
              </figure>
              <div className="damga">
                <span className="font-baslik text-[.66rem] font-black tracking-[.2em]">Seyyar antrenör</span>
                <p className="font-baslik text-2xl font-black italic leading-[.9] sm:text-4xl">Ekipmanıyla<br />gelir.</p>
              </div>
            </div>
          </Acilis>
        </div>

        <KayanSerit kelimeler={SERIT} />
        <Uzmanlik />
        <Ekipman />
        <Nasil />
        <Saha />
        <Sorular />
        <Teklif />
      </main>

      <AltBilgi ad="Mobil Antrenör Kapında">
        <div className="flex flex-wrap items-center gap-6">
          <a href="#uzmanlik" className="font-baslik text-sm font-black italic transition-colors hover:text-vurgu">Uzmanlıklar</a>
          <a href="#ekipman" className="font-baslik text-sm font-black italic transition-colors hover:text-vurgu">Ekipman</a>
          <a href="#teklif" className="font-baslik text-sm font-black italic transition-colors hover:text-vurgu">Teklif al</a>
        </div>
      </AltBilgi>
    </div>
  );
}
