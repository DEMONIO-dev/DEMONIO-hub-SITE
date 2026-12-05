(function () {
  const input = document.getElementById('text-input');
  const stats = document.getElementById('text-stats');

  function updateStats() {
    const text = input.value;
    const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
    stats.textContent = `${words} mot(s) - ${text.length} caractere(s)`;
  }

  function toTitleCase(text) {
    return text.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
  }

  function toSentenceCase(text) {
    const lower = text.toLowerCase();
    return lower.replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());
  }

  function toCamelCase(text) {
    return text
      .trim()
      .toLowerCase()
      .replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase());
  }

  function toSnakeCase(text) {
    return text
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '_')
      .replace(/[^a-z0-9_]/g, '');
  }

  input.addEventListener('input', updateStats);

  document.querySelectorAll('[data-case]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-case');
      const text = input.value;
      switch (mode) {
        case 'upper': input.value = text.toUpperCase(); break;
        case 'lower': input.value = text.toLowerCase(); break;
        case 'title': input.value = toTitleCase(text); break;
        case 'sentence': input.value = toSentenceCase(text); break;
        case 'camel': input.value = toCamelCase(text); break;
        case 'snake': input.value = toSnakeCase(text); break;
      }
      updateStats();
    });
  });

  updateStats();
})();
