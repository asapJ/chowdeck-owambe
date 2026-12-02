export function formatNaira(amount: number): string {
  return '₦' + Number(amount).toLocaleString('en-NG');
}
