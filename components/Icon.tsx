/** Small line icons that sit inside headlines. */
const paths: Record<string, string> = {
  radio: "M4 9h16v11H4zM8 9l9-5M8 14.5h3M15.5 14.5a1.5 1.5 0 1 0 .01 0",
  screen: "M3 5h18v11H3zM9 20h6M12 16v4",
  team: "M8.5 10a3 3 0 1 0 0-.01M15.5 10a3 3 0 1 0 0-.01M3 20c.6-3 2.8-4.5 5.5-4.5S13.4 17 14 20M13.5 15.8c.6-.2 1.3-.3 2-.3 2.7 0 4.9 1.5 5.5 4.5",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  phone: "M6 3h3l1.5 5-2 1.3a11 11 0 0 0 6.2 6.2L16 13.5l5 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z",
  arrow: "M5 12h14M13 6l6 6-6 6",
  spark: "M12 3v4M12 17v4M3 12h4M17 12h4M6.5 6.5l2.5 2.5M15 15l2.5 2.5M17.5 6.5 15 9M9 15l-2.5 2.5",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z",
  cloud: "M7 18h10.5a4 4 0 0 0 .4-8A6 6 0 0 0 6.3 9.3 4.4 4.4 0 0 0 7 18z",
  sign: "M4 17c3-6 5-9 6-9s-1 7 1 7 3-4 4-4-1 3 1 3 3-1 4-2M4 20h16",
  chat: "M4 5h16v11H9l-5 4z",
  expand: "M14 4h6v6M10 20H4v-6M20 4l-6 6M4 20l6-6",
};
export default function Icon({ name, className }: { name: string; className?: string }) {
  return <svg className={`ico ${className ?? ""}`} viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>;
}
