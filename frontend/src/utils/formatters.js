export function formatINR(val) {
  if (val >= 10000000) {
    return '₹ ' + (val / 10000000).toFixed(2) + ' Cr';
  }
  if (val >= 100000) {
    return '₹ ' + (val / 100000).toFixed(2) + ' Lakh';
  }
  return '₹ ' + Math.round(val).toLocaleString('en-IN');
}

export function calculateEMI({ vehiclePrice, downPaymentPercent, tenureMonths, annualRate = 8.5 }) {
  const downPayment = vehiclePrice * (downPaymentPercent / 100);
  const loanAmount = Math.max(vehiclePrice - downPayment, 0);
  const monthlyRate = annualRate / 12 / 100;
  const factor = Math.pow(1 + monthlyRate, tenureMonths);
  const emi = factor > 1 ? (loanAmount * monthlyRate * factor) / (factor - 1) : loanAmount / Math.max(tenureMonths, 1);
  const totalRepay = emi * tenureMonths;
  const totalInterest = totalRepay - loanAmount;
  const principalPct = totalRepay > 0 ? Math.round((loanAmount / totalRepay) * 100) : 100;

  return {
    downPayment,
    loanAmount,
    emi: Math.round(emi),
    totalRepay: Math.round(totalRepay),
    totalInterest: Math.round(totalInterest),
    totalOutlay: Math.round(totalRepay + downPayment),
    principalPct,
  };
}
