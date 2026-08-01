// Placeholder photos shown until you add real rows to the `gallery` table in Supabase.
// Replace by inserting rows (see supabase/schema.sql) or by editing this array directly
// with real photo URLs while you test locally.
function placeholderSvg(bg, fg) {
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 240'%3E%3Crect width='300' height='240' fill='${bg}'/%3E%3Ctext x='150' y='128' font-size='40' text-anchor='middle' fill='${fg}'%3E%E2%99%A5%3C/text%3E%3C/svg%3E`;
}

export const fallbackPhotos = [
  { id: 'f1', url: placeholderSvg('%23522235', '%23ff5c87'), caption: 'momen 1 🤍' },
  { id: 'f2', url: placeholderSvg('%233d1826', '%23cfa46b'), caption: 'momen 2 🤍' },
  { id: 'f3', url: placeholderSvg('%23611b32', '%23ffc2d6'), caption: 'momen 3 🤍' },
  { id: 'f4', url: placeholderSvg('%232a0712', '%23ff5c87'), caption: 'momen 4 🤍' },
];
