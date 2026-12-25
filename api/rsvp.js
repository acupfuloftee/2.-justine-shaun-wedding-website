import { db } from "hatchable";

export const access = "public";
export const methods = ["POST"];

export default async function (req, res) {
  const body = req.body || {};
  const guestName = String(body.guest_name || "").trim().slice(0, 120);
  const email = String(body.email || "").trim().slice(0, 200);
  const attendance = String(body.attendance || "");
  const partySize = Number(body.party_size || 1);
  const dietaryNotes = String(body.dietary_notes || "").trim().slice(0, 500);
  const message = String(body.message || "").trim().slice(0, 1000);

  if (!guestName) return res.status(400).json({ error: "Please enter your name." });
  if (!["joyfully_accepts", "regretfully_declines"].includes(attendance)) {
    return res.status(400).json({ error: "Please choose whether you can attend." });
  }
  if (!Number.isInteger(partySize) || partySize < 1 || partySize > 10) {
    return res.status(400).json({ error: "Party size must be between 1 and 10." });
  }

  await db.query(
    "INSERT INTO wedding_rsvps (guest_name, email, attendance, party_size, dietary_notes, message) VALUES ($1, $2, $3, $4, $5, $6)",
    [guestName, email || null, attendance, partySize, dietaryNotes || null, message || null]
  );
  return res.status(201).json({ ok: true, message: "Thank you! Your RSVP has been received." });
}