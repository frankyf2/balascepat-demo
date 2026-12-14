{
// ---------------------------------------------------------------
// Settings: put your WhatsApp number here (international format, digits only,
// e.g. "60123456789") to switch on the "Cuba percuma 14 hari" form and buttons.
const CONTACT_WHATSAPP = "60196359384"; // also in the footer link in build.py
// ---------------------------------------------------------------

const $ = id => document.getElementById(id);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const icons = () => window.lucide && window.lucide.createIcons();

if (/^\d{10,15}$/.test(CONTACT_WHATSAPP)) document.documentElement.classList.add("has-contact");
$("year").textContent = new Date().getFullYear();

// ---------- Header: border on scroll, mobile menu, current section ----------
const header = document.querySelector(".header");
const onScroll = () => header.classList.toggle("scrolled", scrollY > 8);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

$("menuBtn").addEventListener("click", () => {
  const open = header.classList.toggle("open");
  $("menuBtn").setAttribute("aria-expanded", open);
});
addEventListener("keydown", e => {
  if (e.key === "Escape" && header.classList.contains("open")) {
    header.classList.remove("open"); $("menuBtn").setAttribute("aria-expanded", "false"); $("menuBtn").focus();
  }
});

// ---------- Hero: the 10-second handoff (home page) ----------
let heroTimers = [];
function playHero() {
  heroTimers.forEach(clearTimeout); heroTimers = [];
  const parts = [...document.querySelectorAll("#handoff [data-step]")];
  const secs = $("secs");
  parts.forEach(p => p.classList.remove("in"));
  if (reduce) { parts.forEach(p => p.classList.add("in")); secs.textContent = "8"; return; }
  secs.textContent = "0";
  const at = [300, 1100, 2900, 3900, 5000, 6600, 7400];
  parts.forEach((p, i) => heroTimers.push(setTimeout(() => p.classList.add("in"), at[i])));
  for (let s = 1; s <= 8; s++) heroTimers.push(setTimeout(() => { secs.textContent = s; }, 1100 + s * 220));
}
if ($("handoff")) { $("replay").addEventListener("click", playHero); playHero(); }

// ---------- Intro video: plays by itself, always muted until the visitor taps the sound button ----------
if ($("introVideo")) {
  const v = $("introVideo"), b = $("soundBtn");
  let stopped = reduce; // visitors who ask for less motion start it themselves
  v.controls = false; v.muted = true; b.hidden = false;
  const play = () => v.play().catch(() => {});
  const toggle = () => { stopped = !v.paused; stopped ? v.pause() : play(); };
  new IntersectionObserver(es => { if (es.at(-1).isIntersecting) { stopped || play(); } else { v.pause(); v.muted = true; } }, { threshold: 0.4 }).observe(v);
  v.tabIndex = 0;
  v.addEventListener("click", toggle);
  v.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggle(); } });
  b.addEventListener("click", () => { v.muted = !v.muted; if (!v.muted && v.paused) { stopped = false; play(); } });
  v.addEventListener("volumechange", () => {
    const label = v.muted ? "Buka bunyi" : "Tutup bunyi";
    b.setAttribute("aria-label", label + " video");
    b.innerHTML = `<i data-lucide="${v.muted ? "volume-x" : "volume-2"}"></i><span>${label}</span>`;
    icons();
  });
}

// ---------- How it works (Android / iPhone) ----------
const HOW = {
  a: [
    ["download", "Pasang app di telefon kedai", "App BalasCepat kesan call biasa dan call WhatsApp yang tidak dijawab."],
    ["store", "Isi info kedai", "Servis, harga, kawasan, waktu kerja dan slot. AI hanya jawab berdasarkan info ini."],
    ["calendar-check", "Terima tempahan", "Ringkasan masuk ke WhatsApp anda. Setiap perbualan ada di dashboard."]
  ],
  i: [
    ["phone-forwarded", "Hala call yang tak dijawab", "Dail <code>**61*nombor#</code> sekali di iPhone kedai. Call biasa yang tidak dijawab dihala ke BalasCepat."],
    ["store", "Isi info kedai", "Servis, harga, kawasan, waktu kerja dan slot. AI hanya jawab berdasarkan info ini."],
    ["calendar-check", "Terima tempahan", "Ringkasan masuk ke WhatsApp anda. Setiap perbualan ada di dashboard."]
  ]
};
function setOS(os) {
  $("pa").setAttribute("aria-pressed", os === "a");
  $("pi").setAttribute("aria-pressed", os === "i");
  $("how").innerHTML = HOW[os].map(h => `<li><div class="ico"><i data-lucide="${h[0]}"></i></div><h3>${h[1]}</h3><p>${h[2]}</p></li>`).join("");
  icons();
}
if ($("how")) {
  $("pa").addEventListener("click", () => setOS("a"));
  $("pi").addEventListener("click", () => setOS("i"));
  setOS("a");
}

// ---------- Who it's for ----------
const WHO = [
  { id: "aircond", icon: "air-vent", label: "Aircond",
    first: "Aircond saya bocor air", qs: ["Apa masalah aircond", "Rumah jenis apa", "Berapa unit", "Kawasan mana", "Slot yang sesuai", "Sahkan butiran dan harga"],
    sum: "Bocor air · 2 unit · Kondo, Petaling Jaya · Esok 10 pagi · RM240" },
  { id: "paip", icon: "wrench", label: "Plumber",
    first: "Sinki dapur tersumbat, air naik", qs: ["Apa masalah paip", "Perlu datang segera?", "Rumah atau kedai", "Kawasan mana", "Slot yang sesuai", "Sahkan butiran dan harga"],
    sum: "Sinki tersumbat · Segera · Rumah, Cheras · Hari ini 5 petang · dari RM100" },
  { id: "klinik", icon: "stethoscope", label: "Klinik gigi",
    first: "Nak buat appointment cuci gigi", qs: ["Rawatan apa", "Pesakit baru atau lama", "Nama pesakit", "Slot yang sesuai", "Sahkan butiran"],
    sum: "Cuci gigi · Pesakit baru · Sabtu 11 pagi" },
  { id: "salon", icon: "scissors", label: "Salon",
    first: "Ada slot potong rambut hari ni?", qs: ["Servis apa", "Stylist pilihan", "Slot yang sesuai", "Sahkan butiran"],
    sum: "Potong + cuci · Stylist: sesiapa · Hari ini 4 petang" },
  { id: "pest", icon: "bug", label: "Pest control",
    first: "Banyak anai-anai kat pintu dapur", qs: ["Jenis serangga", "Rumah atau premis perniagaan", "Kawasan mana", "Slot pemeriksaan", "Sahkan butiran"],
    sum: "Anai-anai · Rumah teres, Kajang · Khamis 10 pagi · pemeriksaan" }
];
function setWho(id, focus) {
  const w = WHO.find(x => x.id === id);
  document.querySelectorAll("#chips .chip").forEach(c => {
    const on = c.dataset.id === id;
    c.setAttribute("aria-selected", on); c.tabIndex = on ? 0 : -1;
    if (on && focus) c.focus();
  });
  const s = $("script");
  s.innerHTML = `<p class="first">${w.first}</p>
    <h3>AI tanya, satu per satu</h3><ol>${w.qs.map(q => `<li>${q}</li>`).join("")}</ol>
    <div class="sum"><i data-lucide="calendar-check"></i><span>${w.sum}</span></div>
    <p class="small" style="margin-top:12px">Contoh. Soalan dan harga sebenar ikut tetapan kedai anda.</p>`;
  s.classList.remove("swap"); void s.offsetWidth; if (!reduce) s.classList.add("swap");
  icons();
}
if ($("chips")) {
  $("chips").innerHTML = WHO.map(w => `<button class="chip" role="tab" data-id="${w.id}" aria-controls="script"><i data-lucide="${w.icon}"></i>${w.label}</button>`).join("");
  $("chips").addEventListener("click", e => { const c = e.target.closest(".chip"); if (c) setWho(c.dataset.id); });
  $("chips").addEventListener("keydown", e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const ids = WHO.map(w => w.id);
    const cur = ids.indexOf(document.querySelector('#chips [aria-selected="true"]').dataset.id);
    const next = (cur + (e.key === "ArrowRight" ? 1 : -1) + ids.length) % ids.length;
    setWho(ids[next], true);
  });
  setWho("aircond");
}

// ---------- Trial form (only when CONTACT_WHATSAPP is set) ----------
$("trialForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const name = $("f-name").value.trim(), biz = $("f-biz").value.trim(), type = $("f-type").value;
  $("e-name").textContent = name ? "" : "Sila isi nama anda.";
  $("e-biz").textContent = biz ? "" : "Sila isi nama perniagaan.";
  if (!name || !biz) { (name ? $("f-biz") : $("f-name")).focus(); return; }
  const text = `Hi, saya ${name} dari ${biz} (${type}). Saya nampak demo BalasCepat dan berminat dengan trial percuma 14 hari.`;
  location.href = `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(text)}`;
});

// ---------- Interactive demo ----------
const T = {
  ms: { auto: "Main automatik", again: "Ulang demo", tc: "Pelanggan", to: "Pemilik", lc: "Telefon pelanggan", lo: "Telefon pemilik kedai", biz: "Akaun perniagaan", oday: "Sejuk Jaya Aircond · Hari ini",
    cn: "Call biasa", cw: "Call WhatsApp", calling: "Memanggil…", callingW: "Panggilan suara WhatsApp…", noans: "Tiada jawapan",
    sysmiss: "Panggilan tidak dijawab · 2:14 ptg", sysmissW: "Panggilan suara WhatsApp tidak dijawab · 2:14 ptg",
    greet: "Hi! Maaf, kami tak sempat angkat call tadi. Team kami tengah buat kerja di rumah pelanggan.\n\nSaya pembantu Sejuk Jaya Aircond. Apa masalah aircond anda?",
    q2: "Baik. Rumah jenis apa?", q3: "Berapa unit aircond?", q4: "Kawasan mana ya?", q5: "Slot teknisyen yang masih kosong:",
    check: (p, h, u, a, s, rm) => `Betul semua ini?\n\n${p} · ${u}\n${h} · ${a}\n${s}\n<b class="est">Anggaran: RM${rm}</b>`, confirm: ["Ya, sahkan", "Tukar"], redo: "Baik, kita mula semula. Apa masalah aircond anda?",
    done: (p, h, u, a, s, rm) => `Siap, sudah ditempah!\n\n${p} · ${u}\n${h} · ${a}\n${s}\nAnggaran: RM${rm} (harga akhir selepas pemeriksaan)\n\nTeknisyen akan WhatsApp 30 minit sebelum sampai. Terima kasih!`,
    problems: [["Aircond bocor air", 120], ["Aircond tak sejuk", 150], ["Servis biasa", 80], ["Pasang aircond baru", 350]],
    homes: ["Rumah teres", "Kondo / apartmen", "Rumah semi-D / banglo", "Kedai / pejabat"],
    units: [["1 unit", 1], ["2 unit", 2], ["3 unit", 3], ["4 unit atau lebih", 4]],
    areas: ["Shah Alam", "Petaling Jaya", "Subang Jaya", "Klang"], slots: ["Esok, 10 pagi", "Esok, 3 petang", "Sabtu, 11 pagi"],
    stats: ["Call terlepas", "Dibalas automatik", "Ditempah", "Kerja diselamatkan"],
    missed: "Call terlepas", missedW: "Call WhatsApp terlepas", chatting: "AI sedang berbual…", booked: "Ditempah",
    old: [["9:42 pg", "013-555 2741", "Servis biasa · 2 unit · Puchong", "Hari ini, 4 ptg · RM160", 1], ["11:05 pg", "017-555 9038", "Aircond tak sejuk · Cheras", "Belum tempah, susulan esok", 0]],
    steps: [["phone-missed", "Call terlepas", "Pelanggan call biasa atau WhatsApp, team anda sibuk."], ["message-circle", "WhatsApp automatik", "Dalam 10 saat pelanggan dapat mesej."], ["list-checks", "AI tanya, pelanggan sahkan", "Masalah, premis, unit, kawasan, masa dan anggaran harga."], ["calendar-check", "Tempahan masuk", "Anda dapat ringkasan dengan anggaran harga."]] },
  en: { auto: "Autoplay", again: "Restart demo", tc: "Customer", to: "Owner", lc: "Customer's phone", lo: "Shop owner's phone", biz: "Business account", oday: "Sejuk Jaya Aircond · Today",
    cn: "Phone call", cw: "WhatsApp call", calling: "Calling…", callingW: "WhatsApp voice call…", noans: "No answer",
    sysmiss: "Missed call · 2:14 pm", sysmissW: "Missed WhatsApp voice call · 2:14 pm",
    greet: "Hi! Sorry we couldn't pick up just now. Our team is on a job at a customer's home.\n\nI'm the Sejuk Jaya Aircond assistant. What's the problem with your aircond?",
    q2: "Got it. What type of property is it?", q3: "How many aircond units?", q4: "Which area are you in?", q5: "Technician slots still open:",
    check: (p, h, u, a, s, rm) => `Is this all correct?\n\n${p} · ${u}\n${h} · ${a}\n${s}\n<b class="est">Estimate: RM${rm}</b>`, confirm: ["Yes, confirm", "Change"], redo: "No problem, let's start again. What's the problem with your aircond?",
    done: (p, h, u, a, s, rm) => `Done, you're booked!\n\n${p} · ${u}\n${h} · ${a}\n${s}\nEstimate: RM${rm} (final price after inspection)\n\nThe technician will WhatsApp you 30 minutes before arriving. Thank you!`,
    problems: [["Aircond leaking water", 120], ["Aircond not cold", 150], ["Regular service", 80], ["New aircond install", 350]],
    homes: ["Terrace house", "Condo / apartment", "Semi-D / bungalow", "Shop / office"],
    units: [["1 unit", 1], ["2 units", 2], ["3 units", 3], ["4 or more units", 4]],
    areas: ["Shah Alam", "Petaling Jaya", "Subang Jaya", "Klang"], slots: ["Tomorrow, 10 am", "Tomorrow, 3 pm", "Saturday, 11 am"],
    stats: ["Missed calls", "Auto-replied", "Booked", "Jobs saved"],
    missed: "Missed call", missedW: "Missed WhatsApp call", chatting: "AI is chatting…", booked: "Booked",
    old: [["9:42 am", "013-555 2741", "Regular service · 2 units · Puchong", "Today, 4 pm · RM160", 1], ["11:05 am", "017-555 9038", "Aircond not cold · Cheras", "Not booked, follow up tomorrow", 0]],
    steps: [["phone-missed", "Call missed", "A customer phones or WhatsApp-calls while you're busy."], ["message-circle", "Automatic WhatsApp", "Within 10 seconds they get a message."], ["list-checks", "AI asks, customer confirms", "Problem, property, units, area, time and price estimate."], ["calendar-check", "Booking comes in", "You get a summary with a price estimate."]] }
};
let L = "ms", ct = "n", auto = false, timers = [], pick = [], stats = [2, 2, 1, 160];
const PATH = [0, 1, 1, 1, 0, 0];
const wait = (ms, f) => timers.push(setTimeout(f, ms));
const t = () => T[L];

function setStep(i) {
  $("steps").innerHTML = t().steps.map((s, k) => `<li class="${k < i ? "done" : k === i ? "on" : ""}"><div class="n"><i data-lucide="${k < i ? "check" : s[0]}"></i></div><div><b>${s[1]}</b><span>${s[2]}</span></div></li>`).join("");
  icons();
}
function drawStats() { $("stats").innerHTML = t().stats.map((l, k) => `<div class="st${k === 3 ? " rm" : ""}"><b>${k === 3 ? "RM" + stats[k] : stats[k]}</b><span>${l}</span></div>`).join(""); }
function leadHTML(time, num, line, tag, cls, isNew) { return `<div class="lead${isNew ? " new" : ""}"><div class="r1">${num}<span>${time}</span></div><p>${line}</p><span class="tag ${cls}">${tag}</span></div>`; }
function drawFeed(extra) { $("feed").innerHTML = (extra || "") + t().old.map(o => leadHTML(o[0], o[1], o[2], o[4] ? t().booked + " · " + o[3] : o[3], o[4] ? "ok" : "", false)).join(""); }
function scrollChat() { const m = $("msgs"); m.scrollTop = m.scrollHeight; }
function add(html) { $("msgs").insertAdjacentHTML("beforeend", html); scrollChat(); }
function bot(text, opts, q) {
  add(`<div class="dots b" id="typing"><i></i><i></i><i></i></div>`);
  wait(reduce ? 300 : 1000, () => {
    $("typing")?.remove();
    add(`<div class="b">${text}<time>2:14</time></div>`);
    if (opts) {
      add(`<div class="opts" id="o${q}">${opts.map((o, k) => `<button class="opt" data-q="${q}" data-k="${k}">${o}</button>`).join("")}</div>`);
      if (auto) wait(q === 5 ? 2600 : 1500, () => choose(q, PATH[q]));
    }
  });
}
// What the customer picked: problem, home, units, area, slot, price
function picked() {
  const x = t(), p = x.problems[pick[0]], u = x.units[pick[2]];
  return [p[0], x.homes[pick[1]], u[0], x.areas[pick[3]], x.slots[pick[4]], p[1] * u[1]];
}
function ask(q, again) {
  const x = t();
  if (q === 0) bot(again ? x.redo : x.greet, x.problems.map(p => p[0]), 0);
  if (q === 1) bot(x.q2, x.homes, 1);
  if (q === 2) bot(x.q3, x.units.map(u => u[0]), 2);
  if (q === 3) bot(x.q4, x.areas, 3);
  if (q === 4) bot(x.q5, x.slots, 4);
  if (q === 5) bot(x.check(...picked()), x.confirm, 5);
}
function choose(q, k) {
  const box = $("o" + q); if (!box || box.dataset.used) return;
  box.dataset.used = 1; box.querySelectorAll("button").forEach(b => b.disabled = true);
  const x = t(); pick[q] = k;
  const label = [x.problems, x.homes, x.units, x.areas, x.slots, x.confirm][q][k];
  add(`<div class="b me">${Array.isArray(label) ? label[0] : label}<time>2:14</time></div>`);
  if (q < 5) { wait(500, () => ask(q + 1)); return; }
  if (k === 1) { // "Tukar": ask everything again
    pick = []; document.querySelectorAll("#msgs .opts").forEach(o => o.removeAttribute("id"));
    wait(500, () => ask(0, true)); return;
  }
  const [p, h, u, a, s, rm] = picked();
  wait(500, () => {
    bot(x.done(p, h, u, a, s, rm));
    wait(reduce ? 600 : 1400, () => {
      setStep(3); stats[2]++; stats[3] += rm; drawStats();
      drawFeed(leadHTML("2:14", "012-555 0182", `${ct === "w" ? x.cw : x.cn} · ${p} · ${u} · ${h} · ${a}`, `${x.booked} · ${s} · RM${rm}`, "ok", true));
      if (matchMedia("(max-width:680px)").matches) wait(1200, () => tab("o"));
      auto = false; $("auto").disabled = false;
    });
  });
}
function start() {
  timers.forEach(clearTimeout); timers = []; pick = []; stats = [2, 2, 1, 160];
  const x = t(), w = ct === "w";
  $("msgs").innerHTML = ""; $("call").className = "call"; $("cstat").textContent = w ? x.callingW : x.calling;
  drawStats(); drawFeed(); setStep(0); tab("c");
  wait(reduce ? 1200 : 2800, () => {
    $("call").className = "call miss"; $("cstat").textContent = x.noans;
    stats[0]++; drawStats();
    drawFeed(leadHTML("2:14", "012-555 0182", w ? x.missedW : x.missed, x.chatting, "live", true));
    wait(1300, () => {
      $("call").className = "call off"; setStep(1);
      add(`<div class="sys">${w ? x.sysmissW : x.sysmiss}</div>`);
      wait(700, () => { stats[1]++; drawStats(); setStep(2); ask(0); });
    });
  });
}
function tab(w) {
  $("colC").classList.toggle("show", w === "c"); $("colO").classList.toggle("show", w === "o");
  $("tc").setAttribute("aria-pressed", w === "c"); $("to").setAttribute("aria-pressed", w === "o");
}
function lang(l) {
  L = l;
  $("lms").setAttribute("aria-pressed", l === "ms"); $("len").setAttribute("aria-pressed", l === "en");
  const x = t();
  ["tc", "to", "lc", "lo", "biz", "oday", "cn", "cw"].forEach(k => $(k).textContent = x[k]);
  $("auto").querySelector("span").textContent = x.auto;
  $("again").querySelector("span").textContent = x.again;
  auto = false; $("auto").disabled = false; start();
}
function callType(c) {
  ct = c; $("cn").setAttribute("aria-pressed", c === "n"); $("cw").setAttribute("aria-pressed", c === "w");
  auto = false; $("auto").disabled = false; start();
}
if ($("msgs")) {
  $("msgs").addEventListener("click", e => { const b = e.target.closest(".opt"); if (b) choose(+b.dataset.q, +b.dataset.k); });
  $("again").addEventListener("click", () => { auto = false; $("auto").disabled = false; start(); });
  $("auto").addEventListener("click", () => { auto = true; $("auto").disabled = true; start(); });
  $("lms").addEventListener("click", () => lang("ms"));
  $("len").addEventListener("click", () => lang("en"));
  $("cn").addEventListener("click", () => callType("n"));
  $("cw").addEventListener("click", () => callType("w"));
  $("tc").addEventListener("click", () => tab("c"));
  $("to").addEventListener("click", () => tab("o"));
  lang("ms");
}

icons();
}
