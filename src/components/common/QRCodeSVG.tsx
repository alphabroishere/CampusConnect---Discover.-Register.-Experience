interface QRCodeSVGProps {
  seed?: string;
  size?: number;
  className?: string;
}

// Deterministic 21x21 QR-style matrix with standard 3 finder patterns
export function QRCodeSVG({ seed = 'CC-2026-8492', size = 124, className = '' }: QRCodeSVGProps) {
  const grid = 21;
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isFinderCell = (r: number, c: number) => {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= grid - 7;
    const inBottomLeft = r >= grid - 7 && c < 7;
    if (!inTopLeft && !inTopRight && !inBottomLeft) return null;

    const lr = inBottomLeft ? r - (grid - 7) : r;
    const lc = inTopRight ? c - (grid - 7) : c;

    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  };

  const cells: Array<{ r: number; c: number }> = [];
  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      const finder = isFinderCell(r, c);
      if (finder === true) {
        cells.push({ r, c });
      } else if (finder === null) {
        // Separator whitespace around finder patterns
        if (
          (r === 7 && c <= 7) ||
          (c === 7 && r <= 7) ||
          (r === 7 && c >= grid - 8) ||
          (c === grid - 8 && r <= 7) ||
          (r === grid - 8 && c <= 7) ||
          (c === 7 && r >= grid - 8)
        ) {
          continue;
        }
        const bit = ((hash >>> ((r * 5 + c * 3) % 24)) ^ (r * 7 + c * 11)) & 1;
        if (bit === 1 || (r === 6 && c % 2 === 0) || (c === 6 && r % 2 === 0)) {
          cells.push({ r, c });
        }
      }
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${grid} ${grid}`}
      className={className}
      role="img"
      aria-label={`Digital QR code for ${seed}`}
    >
      <rect width={grid} height={grid} fill="#ffffff" rx="1.2" />
      {cells.map(({ r, c }) => (
        <rect key={`${r}-${c}`} x={c} y={r} width="0.92" height="0.92" rx="0.14" fill="#0F172A" />
      ))}
    </svg>
  );
}
