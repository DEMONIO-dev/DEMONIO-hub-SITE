(function () {
  const lengthInput = document.getElementById('pw-length');
  const lengthValue = document.getElementById('pw-length-value');
  const output = document.getElementById('pw-output');
  const strength = document.getElementById('pw-strength');
  const generateBtn = document.getElementById('pw-generate');
  const copyBtn = document.getElementById('pw-copy');

  const upper = document.getElementById('pw-upper');
  const lower = document.getElementById('pw-lower');
  const digits = document.getElementById('pw-digits');
  const symbols = document.getElementById('pw-symbols');
  const noAmbiguous = document.getElementById('pw-ambiguous');

  const SETS = {
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower: 'abcdefghijklmnopqrstuvwxyz',
    digits: '0123456789',
    symbols: '!@#$%^&*()-_=+[]{}<>?/.,:;~',
  };
  const AMBIGUOUS = /[Il1O0]/g;

  function secureRandomInt(maxExclusive) {
    const array = new Uint32Array(1);
    const limit = Math.floor(0xFFFFFFFF / maxExclusive) * maxExclusive;
    let value;
    do {
      crypto.getRandomValues(array);
      value = array[0];
    } while (value >= limit);
    return value % maxExclusive;
  }

  function buildCharset() {
    let charset = '';
    if (upper.checked) charset += SETS.upper;
    if (lower.checked) charset += SETS.lower;
    if (digits.checked) charset += SETS.digits;
    if (symbols.checked) charset += SETS.symbols;
    if (noAmbiguous.checked) charset = charset.replace(AMBIGUOUS, '');
    return charset;
  }

  function generatePassword() {
    const charset = buildCharset();
    const length = parseInt(lengthInput.value, 10);
    if (!charset) {
      output.value = '';
      strength.textContent = 'Choisis au moins un type de caractere.';
      return;
    }
    let result = '';
    for (let i = 0; i < length; i++) {
      result += charset[secureRandomInt(charset.length)];
    }
    output.value = result;
    strength.textContent = describeStrength(length, charset.length);
  }

  function describeStrength(length, poolSize) {
    const bits = Math.log2(poolSize) * length;
    if (bits < 40) return 'Force : faible';
    if (bits < 64) return 'Force : correcte';
    if (bits < 100) return 'Force : forte';
    return 'Force : tres forte';
  }

  lengthInput.addEventListener('input', () => {
    lengthValue.textContent = lengthInput.value;
    generatePassword();
  });
  [upper, lower, digits, symbols, noAmbiguous].forEach((el) => el.addEventListener('change', generatePassword));
  generateBtn.addEventListener('click', generatePassword);
  copyBtn.addEventListener('click', async () => {
    if (!output.value) return;
    await navigator.clipboard.writeText(output.value);
    copyBtn.textContent = 'Copie !';
    setTimeout(() => { copyBtn.textContent = 'Copier'; }, 1500);
  });

  generatePassword();
})();
