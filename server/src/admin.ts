import { createHash, timingSafeEqual } from "node:crypto";
import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import mongoose from "mongoose";
import { Booking } from "./Booking.js";

export const admin = Router();
const hash = (s: string) => createHash("sha256").update(s).digest();

// sirf ghalat koshishein count hoti hain
admin.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, skipSuccessfulRequests: true }));
admin.use((req, res, next) => {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || !timingSafeEqual(hash(req.get("x-admin-password") ?? ""), hash(password))) {
    return void res.status(401).json({ message: "Password ghalat hai" });
  }
  next();
});

admin.get("/bookings", async (_req, res) => {
  try {
    res.json(await Booking.find().sort({ createdAt: -1 }).limit(200).lean());
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server mein masla hai" });
  }
});

admin.patch("/bookings/:id", async (req, res) => {
  const status = req.body?.status;
  if (!mongoose.isValidObjectId(req.params.id) || !["new", "confirmed", "done", "cancelled"].includes(status)) {
    return void res.status(400).json({ message: "Ghalat request" });
  }
  try {
    // updateOne: purani date wali booking par bhi status badal sake
    const result = await Booking.updateOne({ _id: req.params.id }, { $set: { status } });
    if (!result.matchedCount) return void res.status(404).json({ message: "Booking nahi mili" });
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server mein masla hai" });
  }
});
