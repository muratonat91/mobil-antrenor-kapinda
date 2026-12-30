import { Check } from 'lucide-react';
import { Bolum } from '../ui/bolum.jsx';
import ContactForm from '../ContactForm.jsx';

const ADIMLAR = ['Hızlı geri dönüş ve iletişim', 'Kişiye özel program planlaması', 'Tam donanımlı seyyar ekipman desteği'];

export default function Teklif() {
  return (
    <Bolum id="teklif" zemin="yuzey">
      <div className="grid gap-10 lg:grid-cols-[.82fr_1.18fr] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-baslik text-[clamp(2.7rem,6vw,5rem)] font-black italic leading-[.86] tracking-[-.045em]">
            Harekete<br />Geç<span className="text-vurgu">.</span>
          </h2>
          <p className="mt-6 max-w-[30rem] text-lg text-yazi-2">
            Formu doldur; konumunu, hedefini ve uygun olduğun saatleri paylaş. Seyyar antrenörle hemen iletişime geçelim.
          </p>
          <ul className="mt-9 grid gap-3">
            {ADIMLAR.map((t) => (
              <li key={t} className="flex items-center gap-3 border-b border-cizgi pb-3">
                <span className="grid size-7 shrink-0 place-items-center bg-vurgu text-vurgu-yazi">
                  <Check size={17} strokeWidth={3.5} aria-hidden />
                </span>
                <span className="font-baslik text-lg font-bold italic">{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="border border-cizgi bg-zemin p-6 shadow-kart md:p-10">
          <h3 className="mb-8 font-baslik text-3xl font-black italic">
            Rezervasyon <span className="text-vurgu">formu</span>
          </h3>
          <ContactForm />
        </div>
      </div>
    </Bolum>
  );
}
