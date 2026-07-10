import { Bucket, DioMarkers, TriageLevel } from "../types";

const MARKER_RE = /\[(TRIAGE|BUCKET|COMPLAINT|REDFLAGS|OTC|SPECIALTY):([^\]]*)\]/gi;

/** Extracts Dio's hidden triage markers and returns the cleaned display text. */
export function parseDioResponse(raw: string): {
  content: string;
  markers: DioMarkers;
} {
  const markers: DioMarkers = {};
  let m: RegExpExecArray | null;
  while ((m = MARKER_RE.exec(raw)) !== null) {
    const key = m[1].toUpperCase();
    const value = m[2].trim();
    if (!value) continue;
    switch (key) {
      case "TRIAGE":
        if (["green", "yellow", "red"].includes(value.toLowerCase()))
          markers.triage = value.toLowerCase() as TriageLevel;
        break;
      case "BUCKET":
        if (["A", "B", "C", "D"].includes(value.toUpperCase()))
          markers.bucket = value.toUpperCase() as Bucket;
        break;
      case "COMPLAINT":
        markers.complaint = value;
        break;
      case "REDFLAGS":
        markers.redFlags = value.split(",").map((f) => f.trim()).filter(Boolean);
        break;
      case "OTC":
        markers.otc = value;
        break;
      case "SPECIALTY":
        markers.specialty = value;
        break;
    }
  }
  const content = raw.replace(MARKER_RE, "").replace(/\n{3,}/g, "\n\n").trim();
  return { content, markers };
}
