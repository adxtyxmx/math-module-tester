const operationSelect = document.getElementById('operation');
const inputsContainer = document.getElementById('inputs');
const computeBtn = document.getElementById('computeBtn');
const resetBtn = document.getElementById('resetBtn');
const messageBox = document.getElementById('message');

const operations = {
  sqrt: {
    label: 'Square Root',
    fields: [
      { id: 'value', label: 'Number', type: 'number', placeholder: 'Enter a number' }
    ],
    compute: ({ value }) => Math.sqrt(value),
    format: (result, values) => `The square root of ${values.value} is ${result}.`
  },
  power: {
    label: 'Power',
    fields: [
      { id: 'base', label: 'Base number', type: 'number', placeholder: 'Enter the base' },
      { id: 'exponent', label: 'Power', type: 'number', placeholder: 'Enter the exponent' }
    ],
    compute: ({ base, exponent }) => Math.pow(base, exponent),
    format: (result, values) => `${values.base} raised to the power of ${values.exponent} is ${result}.`
  },
  abs: {
    label: 'Absolute Value',
    fields: [
      { id: 'value', label: 'Number', type: 'number', placeholder: 'Enter a number' }
    ],
    compute: ({ value }) => Math.abs(value),
    format: (result, values) => `The absolute value of ${values.value} is ${result}.`
  },
  remainder: {
    label: 'Remainder',
    fields: [
      { id: 'dividend', label: 'Dividend', type: 'number', placeholder: 'Enter dividend' },
      { id: 'divisor', label: 'Divisor', type: 'number', placeholder: 'Enter divisor' }
    ],
    compute: ({ dividend, divisor }) => dividend % divisor,
    format: (result, values) => `The remainder of ${values.dividend} divided by ${values.divisor} is ${result}.`
  },
  gcd: {
    label: 'GCD',
    fields: [
      { id: 'first', label: 'First number', type: 'number', placeholder: 'Enter first number' },
      { id: 'second', label: 'Second number', type: 'number', placeholder: 'Enter second number' }
    ],
    compute: ({ first, second }) => {
      const a = Math.abs(first);
      const b = Math.abs(second);
      return computeGcd(a, b);
    },
    format: (result, values) => `The GCD of ${values.first} and ${values.second} is ${result}.`
  },
  lcm: {
    label: 'LCM',
    fields: [
      { id: 'first', label: 'First number', type: 'number', placeholder: 'Enter first number' },
      { id: 'second', label: 'Second number', type: 'number', placeholder: 'Enter second number' }
    ],
    compute: ({ first, second }) => {
      const a = Math.abs(first);
      const b = Math.abs(second);
      return a === 0 || b === 0 ? 0 : (a * b) / computeGcd(a, b);
    },
    format: (result, values) => `The LCM of ${values.first} and ${values.second} is ${result}.`
  }
};

function computeGcd(a, b) {
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

function buildInputs(operationKey) {
  inputsContainer.innerHTML = '';
  messageBox.textContent = 'Enter the values and click Compute.';
  messageBox.classList.remove('success');

  if (!operationKey) {
    computeBtn.disabled = true;
    messageBox.textContent = 'Choose an operation to begin.';
    return;
  }

  const operation = operations[operationKey];
  operation.fields.forEach((field) => {
    const label = document.createElement('label');
    label.setAttribute('for', field.id);
    label.textContent = field.label;

    const input = document.createElement('input');
    input.id = field.id;
    input.type = field.type;
    input.placeholder = field.placeholder;
    input.required = true;

    inputsContainer.append(label, input);
  });

  computeBtn.disabled = false;
}

function getValues() {
  const data = {};
  const inputs = inputsContainer.querySelectorAll('input');
  let valid = true;

  inputs.forEach((input) => {
    const value = Number(input.value);
    if (input.value.trim() === '' || Number.isNaN(value)) {
      valid = false;
    }
    data[input.id] = value;
  });

  return { data, valid };
}

function showMessage(text, success = false) {
  messageBox.textContent = text;
  messageBox.classList.toggle('success', success);
}

operationSelect.addEventListener('change', (event) => {
  buildInputs(event.target.value);
});

computeBtn.addEventListener('click', () => {
  const operationKey = operationSelect.value;
  if (!operationKey) {
    showMessage('Please select an operation first.');
    return;
  }

  const { data, valid } = getValues();
  if (!valid) {
    showMessage('Please enter valid numbers in all fields.');
    return;
  }

  const result = operations[operationKey].compute(data);
  const formatted = operations[operationKey].format(result, data);
  showMessage(formatted, true);
});

resetBtn.addEventListener('click', () => {
  operationSelect.value = '';
  inputsContainer.innerHTML = '';
  computeBtn.disabled = true;
  showMessage('Choose an operation to begin.');
});

buildInputs('');
