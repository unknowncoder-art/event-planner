import { Schema, model } from "mongoose";

const text = (max: number) => ({ type: String, required: true, trim: true, maxlength: max });

const schema = new Schema(
  {
    event: { ...text(40), enum: ["Birthday", "Mehndi", "Baraat / Walima", "Engagement"] },
    extras: [{ type: String, enum: ["Flowers", "Lights", "Balloons"] }],
    name: { ...text(60), minlength: 3 },
    phone: { ...text(20), match: /^(\+92|0092|92|0)3\d{9}$/ },
    date: {
      ...text(10),
      match: /^\d{4}-\d{2}-\d{2}$/,
      validate: (v: string) => v >= new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Karachi" }),
    },
    venue: text(150),
    guests: { type: Number, required: true, min: 1, max: 10000 },
    notes: { type: String, trim: true, maxlength: 500, default: "" },
    status: { type: String, enum: ["new", "confirmed", "done", "cancelled"], default: "new" },
  },
  { timestamps: true },
);

export const Booking = model("Booking", schema);
