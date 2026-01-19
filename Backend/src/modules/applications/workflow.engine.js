function getNextStep(currentStep, workflow) {
  return workflow[currentStep + 1] || null;
}

module.exports = { getNextStep };
