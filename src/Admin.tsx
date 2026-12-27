import { FormEvent, useState } from "react";

interface Row {
  _id: string; event: string; extras: string[]; name: string; phone: string;
  date: string; venue: string; guests: number; notes: string; status: string;
}
const STATUSES = ["new", "confirmed", "done", "cancelled"];
const intl = (p: string) => p.replace(/^(\+|00)/, "").replace(/^0/, "92");

export default function Admin() {
  const [password, setPassword] = useState("");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");

  const api = async (url: string, init: RequestInit = {}) => {
    const res = await fetch(`/api/admin${url}`, {
      ...init,
      headers: { "Content-Type": "application/json", "x-admin-password": password },
    });
    if (!res.ok) throw new Error(res.status === 401 ? "Password ghalat hai" : "Masla hua, dobara koshish karein");
    return res.json();
  };

  const run = async (task: () => Promise<void>) => {
    setError("");
    try { await task(); } catch (e) { setError((e as Error).message); }
  };
  const load = () => run(async () => setRows(await api("/bookings")));
  const login = (e: FormEvent) => { e.preventDefault(); load(); };
  const change = (id: string, status: string) => run(async () => {
    await api(`/bookings/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
    setRows((list) => list!.map((r) => (r._id === id ? { ...r, status } : r)));
  });

  return (
    <main className="admin">
      <h1>Bookings</h1>
      {error && <p className="error" role="alert">{error}</p>}
      {!rows ? (
        <form className="form" onSubmit={login}>
          <label>Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
          <button className="btn" type="submit">Login</button>
        </form>
      ) : (
        <>
          <button className="btn" type="button" onClick={load}>Refresh</button>
          {!rows.length && <p>Abhi koi booking nahi aayi.</p>}
          {rows.map((r) => (
            <article key={r._id} className="booking">
              <h2>{r.event}, {r.date}</h2>
              <p>{r.name} ({r.guests} mehmaan)<br />{r.venue}<br />{r.extras.join(", ")}</p>
              {r.notes && <p>Note: {r.notes}</p>}
              <div className="actions">
                <a className="btn" href={`tel:${r.phone}`}>Call</a>
                <a className="btn" href={`https://wa.me/${intl(r.phone)}`} target="_blank" rel="noreferrer">WhatsApp</a>
                <select aria-label="Status" value={r.status} onChange={(e) => change(r._id, e.target.value)}>
                  {STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
            </article>
          ))}
        </>
      )}
    </main>
  );
}
