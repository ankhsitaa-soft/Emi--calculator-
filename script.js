function calculateEMI() {
  let P = parseFloat(document.getElementById('principal').value);
  let annualRate = parseFloat(document.getElementById('rate').value);
  let n = parseInt(document.getElementById('time').value);

  if (P <= 0 || annualRate <= 0 || n <= 0) {
    alert('সঠিক মান ইনপুট দিন');
    return;
  }

  let r = annualRate / (12 * 100);  // মাসিক সুদের হার
  let emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

  document.getElementById('result').innerText = 'আপনার মাসিক EMI: ' + emi.toFixed(2) + ' টাকা';
}