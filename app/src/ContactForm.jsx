import { useState } from 'react';
import { Send } from 'lucide-react';
import { Alan, Dugme } from './ui/index.jsx';

export default function ContactForm() {
  const [state, setState] = useState('idle');

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    try {
      const body = { project_code: import.meta.env.VITE_PROJECT_CODE, ...Object.fromEntries(new FormData(form)) };
      const r = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (!r.ok) throw new Error(String(r.status));
      form.reset();
      setState('sent');
    } catch {
      setState('error');
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Alan ad="Ad Soyad" name="name" required maxLength={120} autoComplete="name" placeholder="Örn. Deniz Yılmaz" />
        <Alan ad="Telefon" name="phone" type="tel" maxLength={40} autoComplete="tel" placeholder="05XX XXX XX XX" ipucu="İsteğe bağlı" />
      </div>
      <Alan ad="E-posta adresi" name="email" type="email" required maxLength={200} autoComplete="email" placeholder="ornek@mail.com" />
      <Alan ad="Hedefin / tercih ettiğin antrenman" name="message" uzun required maxLength={4000} placeholder="Nerede antrenman yapmak istiyorsun? Hedefin nedir?" />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
      <Dugme type="submit" buyuk bekliyor={state === 'sending'} ikon={Send} className="w-full">
        {state === 'sending' ? 'Gönderiliyor…' : 'Teklif al & rezervasyon yap'}
      </Dugme>
      <div role="status" aria-live="polite" className="min-h-6 text-sm font-medium">
        {state === 'sent' && <p className="text-basari">Talebin alındı. Seninle en kısa sürede iletişime geçeceğiz.</p>}
        {state === 'error' && <p className="text-tehlike">Gönderilemedi. Lütfen biraz sonra tekrar dene.</p>}
      </div>
    </form>
  );
}
