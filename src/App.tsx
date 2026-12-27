import { useState } from "react";
import Gallery from "./Gallery";
import BookingForm from "./BookingForm";
import { ADDONS, CONTACT, EVENTS, Item } from "./data";

function Card({
  item,
  active,
  onClick,
}: {
  item: Item;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`card ${active ? "active" : ""}`}
      aria-pressed={active}
      onClick={onClick}
    >
      <img src={item.image} alt="" loading="lazy" />
      <strong>{item.name}</strong>
      <span>{item.note}</span>
      {active && <b className="tick">✓</b>}
    </button>
  );
}

export default function App() {
  const [event, setEvent] = useState<string>("");
  const [addons, setAddons] = useState<string[]>([]);

  const toggle = (id: string) =>
    setAddons((list) =>
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id],
    );

  const chosen = EVENTS.find((e) => e.id === event);
  const extras = ADDONS.filter((a) => addons.includes(a.id)).map((a) => a.name);
  const message = chosen
    ? `Assalam o alaikum, mujhe ${chosen.name} event organize karwana hai. Saath mein: ${extras.join(", ") || "kuch nahi"}.`
    : "Assalam o alaikum, mujhe event organize karwana hai.";

  return (
    <>
      <header className="hero">
        <div className="toran" aria-hidden="true" />
        <h1>Aap ki khushi, hamari sajawat</h1>
        <p>Event chunein, decoration chunein, aur humein WhatsApp kar dein.</p>
        <a className="btn" href="#events">
          Event chunein
        </a>
        <a className="hero-link" href="#gallery">
          Hamara kaam dekhein
        </a>
      </header>

      <main>
        <section id="events">
          <h2>1. Aap ka event kya hai?</h2>
          <div className="grid">
            {EVENTS.map((e) => (
              <Card
                key={e.id}
                item={e}
                active={event === e.id}
                onClick={() => setEvent(e.id)}
              />
            ))}
          </div>
        </section>

        <section>
          <h2>2. Kya kya lagana hai?</h2>
          <div className="grid">
            {ADDONS.map((a) => (
              <Card
                key={a.id}
                item={a}
                active={addons.includes(a.id)}
                onClick={() => toggle(a.id)}
              />
            ))}
          </div>
        </section>

        <section id="booking">
          <h2>3. Apni details likhein</h2>
          <BookingForm event={chosen?.name} extras={extras} />
        </section>

        <Gallery />

        <section id="contact" className="contact">
          <h2>Humse rabta karein</h2>
          <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>
            Call: {CONTACT.phone}
          </a>
          <a
            href={`mailto:${CONTACT.email}?subject=Event booking&body=${encodeURIComponent(message)}`}
          >
            Email: {CONTACT.email}
          </a>
        </section>
      </main>

      <div className="bar">
        <span>
          <strong>{chosen?.name ?? "Pehle event chunein"}</strong>
          <small>{extras.join(", ") || "Decoration optional hai"}</small>
        </span>
        <a className="btn" href={chosen ? "#booking" : "#events"}>
          {chosen ? "Details bharein" : "Chunein"}
        </a>
      </div>
    </>
  );
}
