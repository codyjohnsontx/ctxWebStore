export const riskFromStripeOutcome = (riskLevel?: string | null): number => {
  switch (riskLevel) {
    case "highest":
      return 90;
    case "elevated":
      return 70;
    case "normal":
      return 35;
    case "not_assessed":
      return 50;
    default:
      return 50;
  }
};
