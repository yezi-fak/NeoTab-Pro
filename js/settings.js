const motion = document.getElementById('motion');
const blur = document.getElementById('blur');
const KEY = 'neotab';

function save() {
  localStorage.setItem(KEY, JSON.stringify({
    motion: motion.value,
    blur: blur.value
  }));
}

function load() {
  const s = JSON.parse(localStorage.getItem(KEY) || '{}');
  motion.value = s.motion || 1;
  blur.value = s.blur || 24;
  document.documentElement.style.setProperty('--motion', motion.value);
  document.documentElement.style.setProperty('--blur', blur.value + 'px');
}

motion.oninput = e => {
  document.documentElement.style.setProperty('--motion', e.target.value);
  save();
};

blur.oninput = e => {
  document.documentElement.style.setProperty('--blur', e.target.value + 'px');
  save();
};

document.getElementById('reset').onclick = () => {
  localStorage.removeItem(KEY);
  location.reload();
};

document.getElementById('export').onclick = () => {
  const blob = new Blob([localStorage.getItem(KEY)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'neotab-settings.json';
  a.click();
};

document.getElementById('import').onchange = e => {
  const r = new FileReader();
  r.onload = ev => {
    localStorage.setItem(KEY, ev.target.result);
    load();
  };
  r.readAsText(e.target.files[0]);
};

load();
