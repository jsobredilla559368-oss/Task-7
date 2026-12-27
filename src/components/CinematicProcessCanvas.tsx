import { clamp, easeInOutCubic, seg } from '../lib/cinematicScroll';

/**
 * High-DPI 2D architectural canvas for the 4-beat reversible cinematic build process.
 * Zero video dependencies: re-authored in Obsidian & Citron (#0E1A17, #F4F5F0, #C9F31D, #B8CBC3).
 * Driven strictly by reversible story time `t` (0..3) and subtle pointer parallax `(sx, sy)`.
 */
export function drawProcessCanvas(
  canvas: HTMLCanvasElement,
  storyT: number,
  sx: number,
  sy: number,
  activeStandard: number,
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cssW = canvas.clientWidth;
  const cssH = canvas.clientHeight;
  if (cssW <= 0 || cssH <= 0) return;

  const targetW = Math.round(cssW * dpr);
  const targetH = Math.round(cssH * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }

  ctx.save();
  ctx.scale(dpr, dpr);
  const W = cssW;
  const H = cssH;

  // Base Deep Obsidian Pine ground
  ctx.fillStyle = '#0E1A17';
  ctx.fillRect(0, 0, W, H);

  // Compact banner mode for mobile / narrow static preview (zero label collisions, zero dead space)
  if (W < 640 && H <= 180) {
    const atmosMob = ctx.createRadialGradient(W * 0.5, H * 0.5, 10, W * 0.5, H * 0.5, W * 0.65);
    atmosMob.addColorStop(0, 'rgba(26, 62, 48, 0.45)');
    atmosMob.addColorStop(1, 'rgba(8, 17, 14, 0.25)');
    ctx.fillStyle = atmosMob;
    ctx.fillRect(0, 0, W, H);

    const railY = H * 0.6;
    const leftX = 28;
    const rightX = W - 28;
    const span = Math.max(1, rightX - leftX);

    // Subtle vertical ticks
    ctx.strokeStyle = 'rgba(244, 245, 240, 0.24)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(leftX, railY);
    ctx.lineTo(rightX, railY);
    ctx.stroke();

    const activeX = leftX + (span * activeStandard) / 4;
    ctx.strokeStyle = '#C9F31D';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(leftX, railY);
    ctx.lineTo(activeX, railY);
    ctx.stroke();

    const shortLabels = ['01 TS', '02 RWD', '03 A11Y', '04 PG', '05 SHIP'];
    shortLabels.forEach((label, idx) => {
      const nx = leftX + (span * idx) / 4;
      const isSelected = idx === activeStandard;

      ctx.strokeStyle = isSelected ? 'rgba(201, 243, 29, 0.55)' : 'rgba(244, 245, 240, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(nx, railY);
      ctx.lineTo(nx, H);
      ctx.stroke();

      ctx.fillStyle = isSelected ? '#C9F31D' : '#0E1A17';
      ctx.strokeStyle = isSelected ? '#C9F31D' : '#F4F5F0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(nx, railY, isSelected ? 6.5 : 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (isSelected) {
        ctx.strokeStyle = 'rgba(201, 243, 29, 0.35)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(nx, railY, 13, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.font = `${isSelected ? '600' : '400'} 10.5px "Azeret Mono", monospace`;
      ctx.fillStyle = isSelected ? '#C9F31D' : 'rgba(184, 203, 195, 0.88)';
      ctx.textAlign = idx === 0 ? 'left' : idx === 4 ? 'right' : 'center';
      ctx.fillText(label, nx, railY - 18);
    });

    ctx.restore();
    return;
  }

  // Beat weights (reversible pure functions of storyT in [0, 3])
  const b1to2 = easeInOutCubic(seg(storyT, 0.25, 1.0));
  const b2to3 = easeInOutCubic(seg(storyT, 1.25, 2.0));
  const settle = easeInOutCubic(seg(storyT, 2.2, 2.95));

  // Horizon rises smoothly from 84% -> 42% on Beat 4
  const horizonY = H * (0.84 - settle * 0.42);

  // Subtle botanical obsidian ambient sheen
  const atmos = ctx.createRadialGradient(
    W * (0.72 - settle * 0.14) - sx * 24,
    horizonY * 0.48 - sy * 16,
    24,
    W * 0.68,
    horizonY * 0.55,
    Math.max(W, H) * 0.65,
  );
  atmos.addColorStop(0, 'rgba(26, 62, 48, 0.46)');
  atmos.addColorStop(0.58, 'rgba(14, 26, 23, 0.16)');
  atmos.addColorStop(1, 'rgba(8, 17, 14, 0.38)');
  ctx.fillStyle = atmos;
  ctx.fillRect(0, 0, W, horizonY);

  // Exhibition drafting grid in right canvas region
  const gridLeft = W * (0.44 * (1 - settle));
  const gridStep = Math.max(40, Math.round(W / 28));
  ctx.strokeStyle = 'rgba(244, 245, 240, 0.05)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = Math.floor(gridLeft / gridStep) * gridStep; x <= W; x += gridStep) {
    const px = x - sx * 10;
    ctx.moveTo(px, 0);
    ctx.lineTo(px, horizonY);
  }
  for (let y = gridStep; y < horizonY; y += gridStep) {
    const py = y - sy * 8;
    ctx.moveTo(gridLeft, py);
    ctx.lineTo(W, py);
  }
  ctx.stroke();

  // Giant background watermark sliding past on Beat 2->4
  const watermarkAlpha = clamp(seg(storyT, 0.65, 1.2) * 0.055 * (1 - settle * 0.35), 0, 0.06);
  if (watermarkAlpha > 0.004) {
    ctx.save();
    ctx.font = `800 ${Math.round(Math.min(W * 0.125, 178))}px "Bricolage Grotesque", sans-serif`;
    ctx.fillStyle = `rgba(244, 245, 240, ${watermarkAlpha.toFixed(3)})`;
    ctx.textBaseline = 'bottom';
    const slideX = W * 0.52 - (storyT - 0.6) * W * 0.22 - sx * 18;
    ctx.fillText('SCOPE · DESIGN · ENGINEER · SHIP', slideX, horizonY - 12);
    ctx.restore();
  }

  // Focal exhibition frame on right side
  const frameX = W * (0.50 - settle * 0.42) - sx * 16;
  const frameY = H * (0.14 - settle * 0.05) - sy * 10;
  const frameW = W * (0.43 + settle * 0.41);
  const frameH = H * (0.60 - settle * 0.33);

  // --- BEAT 1: Discovery Coordinate Nodes & Sightlines ---
  const beat1Alpha = 1 - b1to2;
  if (beat1Alpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = beat1Alpha;

    const nodes: Array<[number, number, boolean]> = [
      [0.14, 0.24, false],
      [0.48, 0.16, false],
      [0.82, 0.28, false],
      [0.32, 0.52, true],
      [0.68, 0.58, false],
      [0.2, 0.82, false],
      [0.78, 0.84, false],
    ];

    const edges: Array<[number, number]> = [
      [0, 1],
      [1, 2],
      [0, 3],
      [1, 3],
      [2, 4],
      [3, 4],
      [3, 5],
      [4, 6],
      [5, 6],
    ];

    // Crosshair sightline
    ctx.strokeStyle = 'rgba(244, 245, 240, 0.18)';
    ctx.setLineDash([5, 6]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(frameX + frameW * 0.06, frameY + frameH * 0.94);
    ctx.lineTo(frameX + frameW * 0.94, frameY + frameH * 0.08);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = 'rgba(184, 203, 195, 0.36)';
    ctx.lineWidth = 1.25;
    edges.forEach(([aIdx, bIdx]) => {
      const a = nodes[aIdx];
      const b = nodes[bIdx];
      ctx.beginPath();
      ctx.moveTo(frameX + a[0] * frameW, frameY + a[1] * frameH);
      ctx.lineTo(frameX + b[0] * frameW, frameY + b[1] * frameH);
      ctx.stroke();
    });

    nodes.forEach(([nx, ny, isFocal], idx) => {
      const x = frameX + nx * frameW;
      const y = frameY + ny * frameH;
      if (isFocal) {
        ctx.strokeStyle = 'rgba(201, 243, 29, 0.45)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(x, y, 28, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#C9F31D';
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#0E1A17';
        ctx.strokeStyle = 'rgba(244, 245, 240, 0.72)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(x, y, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      ctx.font = '500 10.5px "Azeret Mono", monospace';
      ctx.fillStyle = isFocal ? '#C9F31D' : 'rgba(184, 203, 195, 0.78)';
      ctx.fillText(`0${idx + 1}`, x + 12, y + 4);
    });

    ctx.restore();
  }

  // --- BEAT 2: Exhibition Grid Wireframe Sheet (matches Obsidian & Citron architecture) ---
  const beat2Alpha = b1to2 * (1 - b2to3);
  if (beat2Alpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = beat2Alpha;

    const pad = 16;
    const bx = frameX + pad;
    const by = frameY + pad;
    const bw = frameW - pad * 2;
    const bh = frameH - pad * 2;

    // Crisp rectilinear exhibition sheet
    ctx.strokeStyle = 'rgba(244, 245, 240, 0.75)';
    ctx.fillStyle = 'rgba(244, 245, 240, 0.035)';
    ctx.lineWidth = 1.5;
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeRect(bx, by, bw, bh);

    // Top gallery headline band rule
    const titleBot = by + bh * 0.27;
    ctx.strokeStyle = 'rgba(244, 245, 240, 0.35)';
    ctx.beginPath();
    ctx.moveTo(bx, titleBot);
    ctx.lineTo(bx + bw, titleBot);
    ctx.stroke();

    // Full-width display headline bars
    ctx.fillStyle = 'rgba(244, 245, 240, 0.85)';
    ctx.fillRect(bx + bw * 0.05, by + bh * 0.07, bw * 0.62, bh * 0.065);
    ctx.fillStyle = '#C9F31D';
    ctx.fillRect(bx + bw * 0.05, by + bh * 0.16, bw * 0.42, bh * 0.065);

    // Vertical asymmetric split below title band (left plate 36% / right action 64%)
    const splitX = bx + bw * 0.38;
    const ledgerTop = by + bh * 0.8;
    ctx.strokeStyle = 'rgba(201, 243, 29, 0.82)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(splitX, titleBot);
    ctx.lineTo(splitX, ledgerTop);
    ctx.stroke();

    // Left portrait plate frame + crosshair ticks
    const px = bx + bw * 0.05;
    const py = titleBot + bh * 0.06;
    const pw = bw * 0.28;
    const ph = (ledgerTop - titleBot) - bh * 0.12;
    ctx.strokeStyle = 'rgba(244, 245, 240, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(px, py, pw, ph);
    ctx.fillStyle = '#C9F31D';
    ctx.font = '600 10px "Azeret Mono", monospace';
    ctx.fillText('+', px + 6, py + 14);
    ctx.fillText('+', px + pw - 14, py + 14);
    ctx.fillText('+', px + 6, py + ph - 6);
    ctx.fillText('+', px + pw - 14, py + ph - 6);

    // Right copy & dual triage rectangles + Citron CTA
    const rx = splitX + bw * 0.05;
    const rw = bw * 0.52;
    ctx.fillStyle = 'rgba(184, 203, 195, 0.48)';
    ctx.fillRect(rx, titleBot + bh * 0.07, rw, bh * 0.025);
    ctx.fillRect(rx, titleBot + bh * 0.12, rw * 0.82, bh * 0.025);

    ctx.strokeStyle = 'rgba(244, 245, 240, 0.6)';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(rx, titleBot + bh * 0.2, rw * 0.47, bh * 0.12);
    ctx.strokeRect(rx + rw * 0.53, titleBot + bh * 0.2, rw * 0.47, bh * 0.12);

    ctx.fillStyle = '#C9F31D';
    ctx.fillRect(rx, titleBot + bh * 0.37, rw * 0.36, bh * 0.085);

    // Bottom 4-column fact ledger band
    ctx.fillStyle = 'rgba(244, 245, 240, 0.1)';
    ctx.fillRect(bx, ledgerTop, bw, bh - (ledgerTop - by));
    ctx.strokeStyle = 'rgba(244, 245, 240, 0.32)';
    for (let col = 1; col < 4; col++) {
      const cx = bx + (bw / 4) * col;
      ctx.beginPath();
      ctx.moveTo(cx, ledgerTop + 8);
      ctx.lineTo(cx, by + bh - 8);
      ctx.stroke();
    }

    ctx.font = '500 10.5px "Azeret Mono", monospace';
    ctx.fillStyle = 'rgba(244, 245, 240, 0.72)';
    ctx.fillText('GRID: 1400 MAX · HAIRLINE FRAME', bx, by - 8);
    ctx.fillStyle = '#C9F31D';
    ctx.fillText('SPLIT: 38 / 62 PLATE', splitX + 8, ledgerTop - 8);

    ctx.restore();
  }

  // --- BEAT 3: Connected Architecture Modules (matches 4 hotspot positions) ---
  const beat3Alpha = b2to3 * (1 - settle);
  if (beat3Alpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = beat3Alpha;

    const pts: Array<[number, number]> = [
      [W * 0.56 - sx * 16, H * 0.27 - sy * 10],
      [W * 0.78 - sx * 16, H * 0.34 - sy * 10],
      [W * 0.60 - sx * 16, H * 0.58 - sy * 10],
      [W * 0.80 - sx * 16, H * 0.64 - sy * 10],
    ];

    const links: Array<[number, number]> = [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
      [0, 3],
    ];

    links.forEach(([aIdx, bIdx], idx) => {
      const [ax, ay] = pts[aIdx];
      const [bx2, by2] = pts[bIdx];
      ctx.strokeStyle = 'rgba(184, 203, 195, 0.32)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx2, by2);
      ctx.stroke();

      const travel = clamp((storyT - 1.3 + idx * 0.14) % 1);
      const px = ax + (bx2 - ax) * travel;
      const py = ay + (by2 - ay) * travel;
      ctx.fillStyle = '#C9F31D';
      ctx.beginPath();
      ctx.arc(px, py, 3.5, 0, Math.PI * 2);
      ctx.fill();
    });

    pts.forEach(([px, py], idx) => {
      ctx.strokeStyle = idx === 3 ? 'rgba(201, 243, 29, 0.72)' : 'rgba(244, 245, 240, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(px - 44, py - 28, 88, 56);
    });

    ctx.restore();
  }

  // --- BEAT 4: Settled Deployment Skyline Above Horizon (01..05 Engineering Nodes) ---
  if (settle > 0.02) {
    ctx.save();
    ctx.globalAlpha = settle;

    const railY = horizonY * 0.56;
    const leftX = W * 0.08;
    const rightX = W * 0.92;
    const span = rightX - leftX;

    ctx.strokeStyle = 'rgba(244, 245, 240, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(leftX, railY);
    ctx.lineTo(rightX, railY);
    ctx.stroke();

    const activeX = leftX + (span * activeStandard) / 4;
    ctx.strokeStyle = '#C9F31D';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(leftX, railY);
    ctx.lineTo(activeX, railY);
    ctx.stroke();

    const labels = [
      '01 TYPESCRIPT',
      '02 RESPONSIVE',
      '03 WCAG AA',
      '04 LARAVEL / PG',
      '05 VERCEL SHIP',
    ];
    labels.forEach((label, idx) => {
      const nx = leftX + (span * idx) / 4;
      const isSelected = idx === activeStandard;

      ctx.strokeStyle = isSelected ? 'rgba(201, 243, 29, 0.6)' : 'rgba(244, 245, 240, 0.15)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(nx, railY);
      ctx.lineTo(nx, horizonY);
      ctx.stroke();

      ctx.fillStyle = isSelected ? '#C9F31D' : '#0E1A17';
      ctx.strokeStyle = isSelected ? '#C9F31D' : '#F4F5F0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(nx, railY, isSelected ? 7.5 : 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (isSelected) {
        ctx.strokeStyle = 'rgba(201, 243, 29, 0.4)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(nx, railY, 16, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.font = `${isSelected ? '600' : '400'} 11px "Azeret Mono", monospace`;
      ctx.fillStyle = isSelected ? '#C9F31D' : 'rgba(184, 203, 195, 0.84)';
      ctx.textAlign = idx === 0 ? 'left' : idx === 4 ? 'right' : 'center';
      ctx.fillText(label, nx, railY - 18);
    });

    ctx.restore();
  }

  // Crisp horizon baseline rule
  ctx.strokeStyle = `rgba(244, 245, 240, ${(0.18 + settle * 0.24).toFixed(3)})`;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, horizonY);
  ctx.lineTo(W, horizonY);
  ctx.stroke();

  // Solid Obsidian Pine base below horizon so settled copy stays >15:1 contrast
  ctx.fillStyle = '#0E1A17';
  ctx.fillRect(0, horizonY + 0.5, W, H - horizonY);

  ctx.restore();
}
