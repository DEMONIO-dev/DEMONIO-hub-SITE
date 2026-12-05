(function () {
  const input = document.getElementById('json-input');
  const output = document.getElementById('json-output');
  const status = document.getElementById('json-status');
  const formatBtn = document.getElementById('json-format');
  const minifyBtn = document.getElementById('json-minify');
  const copyBtn = document.getElementById('json-copy');

  function parseOrFail() {
    try {
      const parsed = JSON.parse(input.value);
      status.textContent = 'JSON valide.';
      status.classList.remove('error');
      return parsed;
    } catch (e) {
      status.textContent = 'JSON invalide : ' + e.message;
      status.classList.add('error');
      output.value = '';
      return null;
    }
  }

  formatBtn.addEventListener('click', () => {
    const parsed = parseOrFail();
    if (parsed !== null) output.value = JSON.stringify(parsed, null, 2);
  });

  minifyBtn.addEventListener('click', () => {
    const parsed = parseOrFail();
    if (parsed !== null) output.value = JSON.stringify(parsed);
  });

  copyBtn.addEventListener('click', async () => {
    if (!output.value) return;
    await navigator.clipboard.writeText(output.value);
    copyBtn.textContent = 'Copie !';
    setTimeout(() => { copyBtn.textContent = 'Copier le resultat'; }, 1500);
  });
})();
