const express = require('express');

const router = express.Router();

// POST /api/financing/calculate
router.post('/calculate', (req, res) => {
  const {
    vehiclePrice,
    downPaymentPercent = 30,
    tenureMonths = 48,
    annualRate = 8.5,
  } = req.body || {};

  const price = Number(vehiclePrice);
  const dpPct = Number(downPaymentPercent);
  const months = Number(tenureMonths);
  const rate = Number(annualRate);

  if (!price || price <= 0 || months <= 0) {
    return res.status(400).json({
      error: 'Valid positive vehiclePrice and tenureMonths are required.',
    });
  }

  const downPayment = Math.round(price * (dpPct / 100));
  const principalLoanAmount = Math.max(price - downPayment, 0);
  const monthlyRate = rate / 12 / 100;
  const factor = Math.pow(1 + monthlyRate, months);
  const monthlyEMI = Math.round(
    factor > 1
      ? (principalLoanAmount * monthlyRate * factor) / (factor - 1)
      : principalLoanAmount / months
  );

  const totalRepayment = monthlyEMI * months;
  const totalInterest = Math.max(totalRepayment - principalLoanAmount, 0);
  const statutoryRoadTaxINR = Math.round(price * 0.12);
  const comprehensiveInsuranceINR = Math.round(price * 0.025);

  return res.json({
    vehiclePrice: price,
    downPaymentPercent: dpPct,
    downPayment,
    principalLoanAmount,
    tenureMonths: months,
    annualRate: rate,
    monthlyEMI,
    totalInterest,
    totalRepayment,
    statutoryRoadTaxINR,
    comprehensiveInsuranceINR,
    totalOnRoadOutlayINR: totalRepayment + downPayment + statutoryRoadTaxINR + comprehensiveInsuranceINR,
  });
});

module.exports = router;
