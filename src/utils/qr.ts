export interface QrCell {
  x: number;
  y: number;
}

const QR_SIZE = 21;

function isFinderModule(r: number, c: number): boolean {
  return (
    (r < 7 && c < 7) ||
    (r < 7 && c >= QR_SIZE - 7) ||
    (r >= QR_SIZE - 7 && c < 7)
  );
}

function isFinderDark(r: number, c: number): boolean {
  const lr = r >= QR_SIZE - 7 ? r - (QR_SIZE - 7) : r;
  const lc = c >= QR_SIZE - 7 ? c - (QR_SIZE - 7) : c;
  if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
  if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
  return false;
}

/**
 * Generates deterministic 21x21 QR-like matrix cells for the prototype pass.
 */
export function buildQrCells(seedText: string): QrCell[] {
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const cells: QrCell[] = [];
  for (let r = 0; r < QR_SIZE; r++) {
    for (let c = 0; c < QR_SIZE; c++) {
      let dark = false;
      if (isFinderModule(r, c)) {
        dark = isFinderDark(r, c);
      } else if (r === 7 || c === 7) {
        dark = false;
      } else {
        hash ^= (r * 31 + c * 17) & 0xff;
        hash = Math.imul(hash, 16777619);
        dark = (hash >>> 3) % 2 === 0;
      }
      if (dark) {
        cells.push({ x: c, y: r });
      }
    }
  }
  return cells;
}
