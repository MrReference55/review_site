const DOCS = [
  {title: "Weeks 1–5 (Aug 30 – Oct 3)", file: "pdfs/Timesheet-and-Evaluation-Form-Week-1-5.pdf"},
  {title: "Weeks 6–10 (Oct 4 – Nov 7)", file: "pdfs/Timesheet-and-Evaluation-Form-Week-6-10.pdf"},
  {title: "Weeks 11–15 (Nov 8 – Dec 5)", file: "pdfs/Timesheet-and-Evaluation-Forms-Week-11-15.pdf"}
];
const tabs = document.getElementById('tabs'), viewer = document.getElementById('viewer');
const openlink = document.getElementById('openlink'), docSel = document.getElementById('doc');
DOCS.forEach((d, i) => {
  const b = document.createElement('button'); b.type = 'button'; b.textContent = d.title;
  b.onclick = () => show(i); tabs.appendChild(b);
  const o = document.createElement('option'); o.value = d.title; o.textContent = d.title; docSel.appendChild(o);
});
function show(i) {
  [...tabs.children].forEach((b, j) => b.classList.toggle('active', i === j));
  viewer.src = DOCS[i].file; openlink.href = DOCS[i].file;
}
show(0);
document.getElementById('date').valueAsDate = new Date();

const c = document.getElementById('sig'), ctx = c.getContext('2d');
ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.strokeStyle = '#000';
let drawing = false, signed = false;
function pos(e) { const r = c.getBoundingClientRect();
  return { x: (e.clientX - r.left) * c.width / r.width, y: (e.clientY - r.top) * c.height / r.height }; }
c.addEventListener('pointerdown', e => { drawing = true; c.setPointerCapture(e.pointerId);
  const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); });
c.addEventListener('pointermove', e => { if (!drawing) return;
  const p = pos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); signed = true; });
['pointerup','pointercancel'].forEach(t => c.addEventListener(t, () => drawing = false));
document.getElementById('clear').onclick = () => { ctx.clearRect(0, 0, c.width, c.height); signed = false; };

const form = document.getElementById('form'), status = document.getElementById('status'),
      btn = document.getElementById('submit');
form.addEventListener('submit', async e => {
  e.preventDefault();
  status.className = '';
  if (!window.SUBMIT_URL) { status.className = 'err'; status.textContent = 'Site not configured: SUBMIT_URL is empty in config.js.'; return; }
  if (!signed) { status.className = 'err'; status.textContent = 'Please sign in the box first.'; return; }
  const payload = {
    name: form.name.value.trim(), date: form.date.value, document: form.document.value,
    comments: form.comments.value.trim(), website: form.website.value,
    signature: c.toDataURL('image/png')
  };
  btn.disabled = true; status.textContent = 'Submitting...';
  try {
    await fetch(window.SUBMIT_URL, { method: 'POST', mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
    status.className = 'ok'; status.textContent = 'Thank you! Your review was submitted.';
    form.reset(); ctx.clearRect(0, 0, c.width, c.height); signed = false;
    document.getElementById('date').valueAsDate = new Date();
  } catch (err) {
    status.className = 'err'; status.textContent = 'Submission failed. Please try again.'; btn.disabled = false;
  }
  btn.disabled = false;
});
