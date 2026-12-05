(function () {
  const input = document.getElementById('b64-input');
  const output = document.getElementById('b64-output');
  const status = document.getElementById('b64-status');
  const copyBtn = document.getElementById('b64-copy');

  function setError(msg) {
    status.textContent = msg;
    status.classList.add('error');
    output.value = '';
  }
  function clearError() {
    status.textContent = '';
    status.classList.remove('error');
  }

  document.getElementById('b64-encode').addEventListener('click', () => {
    try {
      output.value = btoa(unescape(encodeURIComponent(input.value)));
      clearError();
    } catch (e) { setError('Impossible d\'encoder ce texte.'); }
  });

  document.getElementById('b64-decode').addEventListener('click', () => {
    try {
      output.value = decodeURIComponent(escape(atob(input.value)));
      clearError();
    } catch (e) { setError('Base64 invalide.'); }
  });

  document.getElementById('url-encode').addEventListener('click', () => {
    output.value = encodeURIComponent(input.value);
    clearError();
  });

  document.getElementById('url-decode').addEventListener('click', () => {
    try {
      output.value = decodeURIComponent(input.value);
      clearError();
    } catch (e) { setError('Sequence URL invalide.'); }
  });

  copyBtn.addEventListener('click', async () => {
    if (!output.value) return;
    await navigator.clipboard.writeText(output.value);
    copyBtn.textContent = 'Copie !';
    setTimeout(() => { copyBtn.textContent = 'Copier le resultat'; }, 1500);
  });
})();
