import { db } from "hatchable";

export const access = "admin";
export const methods = ["GET"];

function csvCell(value) {
  const s = value == null ? "" : value instanceof Date ? value.toISOString() : String(value);
  return '"' + s.replace(/"/g, '""') + '"';
}

export default async function (req, res) {
  const { rows } = await db.query(
    "SELECT guest_name, email, attendance, party_size, dietary_notes, message, created_at FROM wedding_rsvps ORDER BY created_at DESC"
  );
  const headers = ["Guest name", "Email", "Attendance", "Party size", "Dietary requirements", "Message", "Submitted at"];
  const lines = [headers.map(csvCell).join(",")];
  for (const row of rows) {
    lines.push([
      row.guest_name,
      row.email,
      row.attendance === "joyfully_accepts" ? "Attending" : "Unable to attend",
      row.party_size,
      row.dietary_notes,
      row.message,
      row.created_at
    ].map(csvCell).join(","));
  }
  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", 'attachment; filename="justine-shaun-rsvps.csv"');
  return res.send("\uFEFF" + lines.join("\r\n"));
}