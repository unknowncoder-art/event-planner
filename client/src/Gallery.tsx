import { useRef, useState } from "react";
import { GALLERY } from "./galleryData";

export default function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const photo = GALLERY[index];
  if (!photo) return null;

  const open = (i: number) => { setIndex(i); dialog.current?.showModal(); };
  const move = (step: number) => setIndex((i) => (i + step + GALLERY.length) % GALLERY.length);

  return (
    <section id="gallery">
      <h2>Hamara kaam</h2>
      <div className="strip">
        {GALLERY.map((p, i) => (
          <button key={i} type="button" onClick={() => open(i)}>
            <img src={p.src} alt={p.title} loading="lazy" />
            <span>{p.title}</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="viewer" aria-label={photo.title}>
        <img src={photo.src} alt={photo.title} />
        <p>{photo.title}</p>
        <div>
          <button type="button" onClick={() => move(-1)}>Pichli</button>
          <button type="button" onClick={() => dialog.current?.close()}>Band karein</button>
          <button type="button" onClick={() => move(1)}>Agli</button>
        </div>
      </dialog>
    </section>
  );
}
