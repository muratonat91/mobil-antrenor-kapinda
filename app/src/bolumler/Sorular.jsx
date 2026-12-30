import { ArrowDown } from 'lucide-react';
import { Bolum, Sorular as SoruListesi } from '../ui/bolum.jsx';
import { Dugme } from '../ui/index.jsx';
import { SORULAR } from '../veri.js';

export default function Sorular() {
  return (
    <Bolum id="sorular">
      <div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="baslik-buyuk italic">Sıkça<br />Sorulanlar</h2>
          <p className="mt-5 max-w-[24rem] text-lg text-yazi-2">Aradığın yanıt burada yoksa formu doldur; birlikte netleştirelim.</p>
          <Dugme tur="cerceve" href="#teklif" ikon={ArrowDown} className="mt-7 font-baslik font-black italic">Teklif al</Dugme>
        </div>
        <div className="sorular-liste">
          <SoruListesi ogeler={SORULAR} />
        </div>
      </div>
    </Bolum>
  );
}
