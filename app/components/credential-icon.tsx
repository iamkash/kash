const paths = {
  education: "m2 9 10-5 10 5-10 5L2 9Zm4 2v5c4 3 8 3 12 0v-5m4-2v7",
  engineering: "M8 3h8l2 4 4 2v6l-4 2-2 4H8l-2-4-4-2V9l4-2 2-4Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  business: "M4 20h16M5 16v-4m5 4V9m5 7V6m5 10V3M4 8l4-4",
  voice: "m3 10 5 0 11-5v14L8 14H3v-4ZM7 14l2 6h3l-2-5m12-6v6",
  leadership: "M9 7a3 3 0 1 0 6 0 3 3 0 0 0-6 0ZM6 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M3 8a2 2 0 0 1 2-2m0 7a3 3 0 0 0-3 3m19-8a2 2 0 0 0-2-2m0 7a3 3 0 0 1 3 3",
  mentor: "M12 21v-8m0 2C6 15 3 12 3 7c5 0 9 2 9 8Zm0-2c0-5 3-8 9-9 0 5-3 9-9 9Z",
  certificate: "M6 3h12v11H6zM9 7h6m-6 4h4m-4 3-1 7 4-2 4 2-1-7",
  links: "M9 15l6-6m-6 8-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m0 8a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-1 1"
};

export function CredentialIcon({ kind }: { kind: keyof typeof paths }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[kind]} />
    </svg>
  );
}
