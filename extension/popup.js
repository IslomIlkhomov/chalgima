const enabled = document.getElementById('enabled');
const strength = document.getElementById('strength');
const reveal = document.getElementById('clickToReveal');
const amount = document.getElementById('amount');
const options = document.getElementById('options');
const hint = document.getElementById('hint');

function updateLabels() {
  options.disabled = !enabled.checked;
  amount.value = strength.value + ' px';
  hint.textContent = reveal.checked
    ? 'Bir marta bossangiz, rasm tiniqlaşadi. Yana bossangiz, video oçiladi. Sarlavhani bossangiz, video darhol oçiladi.'
    : 'Rasmni yoki sarlavhani bossangiz, video darhol oçiladi.';
}

async function initialize() {
  const settings = await chrome.storage.local.get(quietDefaults);
  enabled.checked = settings.enabled;
  strength.value = settings.strength;
  reveal.checked = settings.clickToReveal;
  updateLabels();

  enabled.addEventListener('change', () => {
    updateLabels();
    chrome.storage.local.set({ enabled: enabled.checked });
  });
  strength.addEventListener('input', () => {
    updateLabels();
    chrome.storage.local.set({ strength: strength.valueAsNumber });
  });
  reveal.addEventListener('change', () => {
    updateLabels();
    chrome.storage.local.set({ clickToReveal: reveal.checked });
  });
}

initialize();
