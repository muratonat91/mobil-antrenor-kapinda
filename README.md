# Mobil Antrenör Kapında

Evde, parkta veya açık alanda birebir spor eğitimi veren seyyar antrenörler için tanıtım ve teklif sitesi.

![Ana sayfa](ekran.png)

| | |
| --- | --- |
| Canlı adres | https://mobil-antrenor-kapinda.87-192-37-55.sslip.io/ |
| Tür | Tanıtım sitesi |
| Kod | PRJ-007 |

## Neler var

- Dört uzmanlık: fonksiyonel antrenman, pilates, kilo verme, kas geliştirme
- Antrenörün yanında getirdiği ekipman listesi
- "Nasıl işler" adımları ve sık sorulan sorular
- Teklif ve rezervasyon formu

## Klasörler

- `app/src`: arayüz (React, Tailwind)
- `app/public`: görseller ve sabit dosyalar

## Bilgisayarda çalıştırma

```
cd app
npm install
npm run build
npx vite preview
```

Form mesajları fabrika panelindeki **Talepler** sayfasına düşer; bilgisayarda çalıştırınca gönderilmez.

## Notlar

- İstekte geçen antrenör kadrosu ve başarı hikâyeleri, gerçek bilgi verilmediği için eklenmedi.
