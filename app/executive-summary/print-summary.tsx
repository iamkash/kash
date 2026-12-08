"use client";

export function PrintSummary() {
  return <button className="action" type="button" onClick={() => window.print()}>Print or save as PDF</button>;
}
