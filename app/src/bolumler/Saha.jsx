import { Bolum, Galeri } from '../ui/bolum.jsx';
import { FOTO } from '../fotolar.js';

export default function Saha() {
  return (
    <Bolum
      id="saha" zemin="yuzey"
      baslik="Saha Neresi Olursa."
      metin="Ev, park ya da açık alan; antrenman alanını sen seç, gerisini antrenöre bırak."
    >
      <Galeri fotolar={[FOTO[2], FOTO[5], FOTO[4], FOTO[1], FOTO[0]]} />
    </Bolum>
  );
}
