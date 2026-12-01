const enabled = document.getElementById('enabled');
const strength = document.getElementById('strength');
const amount = document.getElementById('amount');
const options = document.getElementById('options');

function updateLabels() {
  options.disabled = !enabled.checked;
  amount.value = strength.value + ' px';
}

async function initialize() {
  const settings = await chrome.storage.local.get(quietDefaults);
  enabled.checked = settings.enabled;
  strength.value = settings.strength;
  updateLabels();

  enabled.addEventListener('change', () => {
    updateLabels();
    chrome.storage.local.set({ enabled: enabled.checked });
  });
  strength.addEventListener('input', () => {
    updateLabels();
    chrome.storage.local.set({ strength: strength.valueAsNumber });
  });
}

initialize();
