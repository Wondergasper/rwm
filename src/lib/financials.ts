export interface MoveInCostItem {
  label: string;
  amount: number;
}

const NAIRA_FORMATTER = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0,
});

export function parseNairaPrice(price: string): number {
  const normalized = price.toLowerCase().replace(/[₦,\s+]/g, '');
  const multiplier = normalized.endsWith('m')
    ? 1_000_000
    : normalized.endsWith('k')
      ? 1_000
      : 1;
  const numeric = Number.parseFloat(normalized.replace(/[mk]/g, ''));

  return Number.isFinite(numeric) ? Math.round(numeric * multiplier) : 0;
}

export function formatNaira(amount: number): string {
  return NAIRA_FORMATTER.format(amount).replace('NGN', '₦');
}

export function computeMoveInCosts(price: string) {
  const annualRent = parseNairaPrice(price);
  const items: MoveInCostItem[] = [
    { label: 'Annual Rent', amount: annualRent },
    { label: 'Agency Fee (10%)', amount: Math.round(annualRent * 0.1) },
    { label: 'Legal Fee (5%)', amount: Math.round(annualRent * 0.05) },
    { label: 'Caution Deposit', amount: 200_000 },
    { label: 'Service Charge', amount: 150_000 },
  ];

  return {
    items,
    total: items.reduce((sum, item) => sum + item.amount, 0),
  };
}
