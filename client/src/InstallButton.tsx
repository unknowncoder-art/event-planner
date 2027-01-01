import { useEffect, useState } from "react";

type Prompt = Event & { prompt: () => Promise<void> };
let saved: Prompt | null = null;
// event jaldi aata hai, is liye file load hote hi sunte hain
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  saved = e as Prompt;
  window.dispatchEvent(new Event("can-install"));
});

export default function InstallButton() {
  const [ready, setReady] = useState(!!saved);
  useEffect(() => {
    const on = () => setReady(true);
    window.addEventListener("can-install", on);
    return () => window.removeEventListener("can-install", on);
  }, []);
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (matchMedia("(display-mode: standalone)").matches) return null;
  if (ready) return (
    <button type="button" className="install" onClick={async () => { await saved?.prompt(); saved = null; setReady(false); }}>
      Phone par app lagayein
    </button>
  );
  return ios ? <p className="ios-hint">App lagane ke liye Safari mein Share, phir “Add to Home Screen” dabayein.</p> : null;
}
