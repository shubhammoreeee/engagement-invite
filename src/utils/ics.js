export function downloadICS() {
  const startUtc = "20261220T130000Z";
  const endUtc   = "20261220T163000Z";

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Abhishek & Ankita//Engagement//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:abhishek-ankita-engagement-2026@invite",
    "DTSTAMP:" + formatNowUtc(),
    "DTSTART:" + startUtc,
    "DTEND:" + endUtc,
    "SUMMARY:Abhishek & Ankita \u2014 Engagement (Sakharpuda)",
    "DESCRIPTION:You are cordially invited to celebrate the engagement of Abhishek & Ankita.\\nDate: Sunday\\, 20 December 2026 at 6:30 PM onwards.\\nVenue: Manish Nagar Societies Function Hall\\, Gharkul Society\\, Manish Nagar\\, Four Bungalows\\, Andheri West\\, Mumbai \u2013 400053",
    "LOCATION:Manish Nagar Societies Function Hall\\, Gharkul Society\\, Manish Nagar\\, Four Bungalows\\, Andheri West\\, Mumbai \u2013 400053",
    "STATUS:CONFIRMED",
    "TRANSP:OPAQUE",
    "BEGIN:VALARM",
    "TRIGGER:-PT1D",
    "ACTION:DISPLAY",
    "DESCRIPTION:Abhishek & Ankita's engagement is tomorrow! \uD83C\uDF89",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([lines], { type: "text/calendar;charset=utf-8" });
  const url  = URL.createObjectURL(blob);
  const a    = Object.assign(document.createElement("a"), {
    href: url,
    download: "abhishek-ankita-engagement.ics",
  });
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function formatNowUtc() {
  return new Date()
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "")
    .slice(0, 15) + "Z";
}
