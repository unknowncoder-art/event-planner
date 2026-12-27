import { fileURLToPath } from "node:url";
import express from "express";
import { rateLimit } from "express-rate-limit";
import mongoose from "mongoose";
import { admin } from "./admin.js";
import { Booking } from "./Booking.js";

const app = express();
app.set("trust proxy", 1); // hosting proxy ke peeche rate limit ke liye
app.use(express.json({ limit: "10kb" }));

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 });
app.use("/api/admin", admin);

app.post("/api/bookings", limiter, async (req, res) => {
  try {
    // status client se nahi lete
    const { event, extras, name, phone, date, venue, guests, notes } = req.body ?? {};
    const booking = await Booking.create({
      event, extras, name, date, venue, guests, notes,
      phone: String(phone ?? "").replace(/[\s-]/g, ""),
    });
    res.status(201).json({ id: booking.id });
  } catch (err) {
    if (err instanceof mongoose.Error.ValidationError) {
      return void res.status(400).json({ message: "Details dobara check karein" });
    }
    console.error(err);
    res.status(500).json({ message: "Server mein masla hai" });
  }
});

// live hone par React build bhi yahi server dikhata hai
const dist = fileURLToPath(new URL("../../client/dist", import.meta.url));
app.use(express.static(dist));
app.get("*", (_req, res) => res.sendFile("index.html", { root: dist }));

const { MONGO_URI, PORT = "5000" } = process.env;
if (!MONGO_URI) throw new Error("MONGO_URI .env mein set karein");
await mongoose.connect(MONGO_URI);
app.listen(Number(PORT), () => console.log(`API chal rahi hai: ${PORT}`));
