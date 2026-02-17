  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  function parseTime(str) {
    const [h, m, s] = str.split(':').map(Number);
    return h * 3600 + m * 60 + s;
  }
  function formatTime(s) {
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
  }

  let t1 = parseTime('02:14:38');
  let t2 = parseTime('00:45:12');

  setInterval(() => {
    if (t1 > 0) t1--;
    if (t2 > 0) t2--;
    const el1 = document.getElementById('t1');
    const el2 = document.getElementById('t2');
    if (el1) el1.textContent = formatTime(t1);
    if (el2) el2.textContent = formatTime(t2);
  }, 1000);