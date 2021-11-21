let hits = 0;

export async function fetchNotes() {
  hits += 1;
  await new Promise((r) => setTimeout(r, 400));
  return { hits, items: ['alpha', 'beta', 'gamma'] };
}