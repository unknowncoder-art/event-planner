import { FormEvent, useState } from "react";
import { CONTACT } from "./data";

export interface Booking { name: string; phone: string; date: string; venue: string; guests: string; notes: string }
type Errors = Partial<Record<keyof Booking, string>>;

const EMPTY: Booking = { name: "", phone: "", date: "", venue: "", guests: "", notes: "" };
const today = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

function validate(b: Booking): Errors {
  const e: Errors = {};
  if (b.name.trim().length < 3) e.name = "Apna poora naam likhein";
  if (!/^(\+92|0092|92|0)3\d{9}$/.test(b.phone.replace(/[\s-]/g, ""))) e.phone = "Mobile number aise likhein: 03001234567";
  if (!b.date || b.date < today()) e.date = "Aaj ya aage ki date chunein";
  if (!b.venue.trim()) e.venue = "Jagah ya area likhein";
  if (!(Number(b.guests) >= 1)) e.guests = "Mehmaanon ki tadaad likhein";
  return e;
}

const FIELDS: { key: keyof Booking; label: string; type: string; auto?: string }[] = [
  { key: "name", label: "Aap ka naam", type: "text", auto: "name" },
  { key: "phone", label: "Mobile number", type: "tel", auto: "tel" },
  { key: "date", label: "Event ki date", type: "date" },
  { key: "venue", label: "Jagah / area", type: "text" },
  { key: "guests", label: "Kitne mehmaan?", type: "number" },
];

export default function BookingForm({ event, extras }: { event?: string; extras: string[] }) {
  const [data, setData] = useState<Booking>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [eventError, setEventError] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [sentLink, setSentLink] = useState("");

  const set = (key: keyof Booking, value: string) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const found = validate(data);
    setErrors(found);
    setEventError(!event);
    const first = FIELDS.find((f) => found[f.key]);
    if (!event) return document.getElementById("events")?.scrollIntoView();
    if (first) return document.getElementById(first.key)?.focus();

    const text = [
      "Assalam o alaikum, booking request:",
      `Event: ${event}`,
      `Decoration: ${extras.join(", ") || "kuch nahi"}`,
      ...FIELDS.map((f) => `${f.label}: ${data[f.key]}`),
      data.notes && `Note: ${data.notes}`,
    ].filter(Boolean).join("\n");
    const link = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
    setStatus("sending");
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, event, extras }),
      });
      if (!res.ok) throw new Error();
      setSentLink(link);
      setData(EMPTY);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  };

  if (sentLink) return (
    <div className="form" role="status">
      <h3>Booking mil gayi. Hum aap se rabta karenge.</h3>
      <a className="btn" href={sentLink}>WhatsApp par bhi bhejein</a>
      <button className="link" type="button" onClick={() => setSentLink("")}>Nayi booking karein</button>
    </div>
  );

  return (
    <form className="form" onSubmit={submit} noValidate>
      {eventError && !event && <p className="error" role="alert">Pehle upar se event chunein</p>}
      {FIELDS.map((f) => (
        <label key={f.key}>
          {f.label}
          <input id={f.key} type={f.type} autoComplete={f.auto} value={data[f.key]}
            min={f.type === "date" ? today() : f.type === "number" ? 1 : undefined}
            aria-invalid={!!errors[f.key]} onChange={(e) => set(f.key, e.target.value)} />
          {errors[f.key] && <small className="error" role="alert">{errors[f.key]}</small>}
        </label>
      ))}
      <label>
        Koi khaas baat? (optional)
        <textarea rows={3} value={data.notes} onChange={(e) => set("notes", e.target.value)} />
      </label>
      {status === "error" && (
        <p className="error" role="alert">
          Booking save nahi hui. Dobara koshish karein ya <a href={`https://wa.me/${CONTACT.whatsapp}`}>WhatsApp</a> karein.
        </p>
      )}
      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Bhej rahe hain..." : "Booking bhejein"}
      </button>
    </form>
  );
}
