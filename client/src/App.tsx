import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Gallery from "./Gallery";
import BookingForm from "./BookingForm";
import InstallButton from "./InstallButton";
import { ADDONS, CONTACT, EVENTS, Item } from "./data";

function Card({ item, active, onClick }: { item: Item; active: boolean; onClick: () => void }) {
  return (
    <motion.button type="button" className={`card ${active ? "active" : ""}`} aria-pressed={active}
      onClick={onClick} whileTap={{ scale: 0.95 }}>
      <img src={item.image} alt="" loading="lazy" />
      <strong>{item.name}</strong>
      <span>{item.note}</span>
      <AnimatePresence>
        {active && (
          <motion.b className="tick" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }}>✓</motion.b>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export default function App() {
  const [event, setEvent] = useState("");
  const [addons, setAddons] = useState<string[]>([]);
  const toggle = (id: string) =>
    setAddons((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));

  const chosen = EVENTS.find((e) => e.id === event);
  const extras = ADDONS.filter((a) => addons.includes(a.id)).map((a) => a.name);
  const message = chosen
    ? `Assalam o alaikum, mujhe ${chosen.name} event organize karwana hai. Saath mein: ${extras.join(", ") || "kuch nahi"}.`
    : "Assalam o alaikum, mujhe event organize karwana hai.";

  return (
    <>
      <header className="hero">
        <motion.div className="toran" aria-hidden="true" initial={{ y: -48 }} animate={{ y: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 9 }} />
        <h1>Aap ki khushi, hamari sajawat</h1>
        <p>Event chunein, decoration chunein, aur booking bhej dein.</p>
        <a className="btn" href="#events">Event chunein</a>
        <a className="hero-link" href="#gallery">Hamara kaam dekhein</a>
        <InstallButton />
      </header>

      <main>
        <section id="events">
          <h2>1. Aap ka event kya hai?</h2>
          <div className="grid">
            {EVENTS.map((e) => <Card key={e.id} item={e} active={event === e.id} onClick={() => setEvent(e.id)} />)}
          </div>
        </section>
        <section>
          <h2>2. Kya kya lagana hai?</h2>
          <div className="grid">
            {ADDONS.map((a) => <Card key={a.id} item={a} active={addons.includes(a.id)} onClick={() => toggle(a.id)} />)}
          </div>
        </section>
        <section id="booking">
          <h2>3. Apni details likhein</h2>
          <BookingForm event={chosen?.name} extras={extras} />
        </section>
        <Gallery />
        <section id="contact" className="contact">
          <h2>Humse rabta karein</h2>
          <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>Call: {CONTACT.phone}</a>
          <a href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`}>WhatsApp karein</a>
          <a href={`mailto:${CONTACT.email}?subject=Event booking&body=${encodeURIComponent(message)}`}>Email: {CONTACT.email}</a>
        </section>
      </main>

      <div className="bar">
        <motion.span key={event + addons.join()} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <strong>{chosen?.name ?? "Pehle event chunein"}</strong>
          <small>{extras.join(", ") || "Decoration optional hai"}</small>
        </motion.span>
        <a className="btn" href={chosen ? "#booking" : "#events"}>{chosen ? "Details bharein" : "Chunein"}</a>
      </div>
    </>
  );
}
