(function () {
  const category = document.getElementById('conv-category');
  const fromSelect = document.getElementById('conv-from');
  const toSelect = document.getElementById('conv-to');
  const input = document.getElementById('conv-input');
  const output = document.getElementById('conv-output');

  // Facteurs de conversion vers une unite de reference par categorie.
  const UNITS = {
    length: {
      ref: 'm',
      units: { mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048, mi: 1609.344 },
      labels: { mm: 'Millimetres', cm: 'Centimetres', m: 'Metres', km: 'Kilometres', in: 'Pouces', ft: 'Pieds', mi: 'Miles' },
    },
    weight: {
      ref: 'kg',
      units: { mg: 0.000001, g: 0.001, kg: 1, t: 1000, lb: 0.453592, oz: 0.0283495 },
      labels: { mg: 'Milligrammes', g: 'Grammes', kg: 'Kilogrammes', t: 'Tonnes', lb: 'Livres', oz: 'Onces' },
    },
    temperature: {
      ref: 'c',
      units: { c: 'c', f: 'f', k: 'k' },
      labels: { c: 'Celsius', f: 'Fahrenheit', k: 'Kelvin' },
    },
  };

  function populateSelects() {
    const cat = UNITS[category.value];
    const options = Object.keys(cat.units)
      .map((u) => `<option value="${u}">${cat.labels[u]}</option>`)
      .join('');
    fromSelect.innerHTML = options;
    toSelect.innerHTML = options;
    toSelect.selectedIndex = Math.min(1, toSelect.options.length - 1);
  }

  function convertTemperature(value, from, to) {
    let celsius;
    if (from === 'c') celsius = value;
    else if (from === 'f') celsius = (value - 32) * (5 / 9);
    else celsius = value - 273.15;

    if (to === 'c') return celsius;
    if (to === 'f') return celsius * (9 / 5) + 32;
    return celsius + 273.15;
  }

  function convert() {
    const cat = category.value;
    const value = parseFloat(input.value);
    if (Number.isNaN(value)) { output.value = ''; return; }

    let result;
    if (cat === 'temperature') {
      result = convertTemperature(value, fromSelect.value, toSelect.value);
    } else {
      const def = UNITS[cat];
      const inRef = value * def.units[fromSelect.value];
      result = inRef / def.units[toSelect.value];
    }
    output.value = Number.isFinite(result) ? parseFloat(result.toFixed(6)).toString() : '';
  }

  category.addEventListener('change', () => { populateSelects(); convert(); });
  [fromSelect, toSelect, input].forEach((el) => el.addEventListener('input', convert));

  populateSelects();
  convert();
})();
