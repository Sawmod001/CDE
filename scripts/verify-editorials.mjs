// One-off: fetch every editorial page, extract every next/image URL, and
// verify each returns 200 (final check before commit).
const base = "http://localhost:3100";
const list = await (await fetch(`${base}/editorials/`)).text();
const slugs = [...list.matchAll(/href="\/editorials\/([^/]+)\/"/g)].map((m) => m[1]);
console.log(`pages: ${slugs.length}`);

const urls = new Set();
let failures = 0;
for (const slug of slugs) {
  const html = await (await fetch(`${base}/editorials/${slug}/`)).text();
  if (!html.includes("<h1")) { console.log(`NO H1: ${slug}`); failures += 1; }
  for (const m of html.matchAll(/src="(\/_next\/image\/[^"]+)"/g)) {
    const u = m[1].replaceAll("&amp;", "&");
    if (decodeURIComponent(u).includes("images/editorials")) urls.add(u);
  }
  if (html.includes("/public/") || html.includes("%2Fpublic%2F")) { console.log(`PUBLIC PATH: ${slug}`); failures += 1; }
}

console.log(`unique editorial images: ${urls.size}`);
for (const u of urls) {
  const res = await fetch(`${base}${u}`);
  if (!res.ok) { console.log(`FAIL ${res.status}: ${u.slice(0, 110)}`); failures += 1; }
  else console.log(`OK ${res.status} ${u.match(/url=([^&]+)/)[1].slice(-60)}`);
}
console.log(failures === 0 ? "ALL PASS" : `FAILURES: ${failures}`);
