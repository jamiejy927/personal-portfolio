import { useEffect, useRef } from 'react';
import { drawCover, fitCanvas, loadImage, prefersReducedMotion } from '../lib/canvas';
import lensSource from './DotLens.tsx?raw';

const LENS_RADIUS = 130;
const FONT_SIZE = 9;
const LINE_HEIGHT = 10;
const FONT = `600 ${FONT_SIZE}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;

const CODE = lensSource.replace(/\s+/g, ' ').trim();

export default function DotLens({ src }: { src: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || prefersReducedMotion()) return;

    const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#f1f4f7';
    const off = document.createElement('canvas');
    const offCtx = off.getContext('2d', { willReadFrequently: true });
    if (!offCtx) return;

    let img: HTMLImageElement | null = null;
    let width = 0;
    let height = 0;
    let cellW = 7;
    let cols = 0;
    let rows = 0;
    let colors: string[] = [];
    let rafId = 0;
    let disposed = false;
    const lens = { x: 0, y: 0, tx: 0, ty: 0, r: 0, inside: false };

    const resize = () => {
      ({ width, height } = fitCanvas(canvas, ctx));
      if (!img || !width) return;
      ctx.font = FONT;
      cellW = ctx.measureText('M').width;
      cols = Math.ceil(width / cellW);
      rows = Math.ceil(height / LINE_HEIGHT);

      off.width = Math.ceil(width);
      off.height = Math.ceil(height);
      drawCover(offCtx, img, off.width, off.height);
      const data = offCtx.getImageData(0, 0, off.width, off.height).data;

      colors = new Array(cols * rows);
      for (let row = 0; row < rows; row++) {
        const y = Math.min(off.height - 1, Math.floor(row * LINE_HEIGHT + LINE_HEIGHT / 2));
        for (let col = 0; col < cols; col++) {
          const x = Math.min(off.width - 1, Math.floor(col * cellW + cellW / 2));
          const i = (y * off.width + x) * 4;
          colors[row * cols + col] = `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`;
        }
      }
    };

    const draw = () => {
      rafId = requestAnimationFrame(draw);
      const targetR = lens.inside ? LENS_RADIUS : 0;
      if (lens.r < 0.5 && targetR === 0) {
        if (lens.r !== 0) {
          lens.r = 0;
          ctx.clearRect(0, 0, width, height);
        }
        return;
      }

      lens.r += (targetR - lens.r) * 0.15;
      lens.x += (lens.tx - lens.x) * 0.2;
      lens.y += (lens.ty - lens.y) * 0.2;
      ctx.clearRect(0, 0, width, height);
      if (!colors.length) return;

      ctx.save();
      ctx.beginPath();
      ctx.arc(lens.x, lens.y, lens.r, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = bg;
      ctx.fillRect(lens.x - lens.r, lens.y - lens.r, lens.r * 2, lens.r * 2);

      ctx.font = FONT;
      ctx.textBaseline = 'middle';
      const c0 = Math.max(0, Math.floor((lens.x - lens.r) / cellW));
      const c1 = Math.min(cols - 1, Math.ceil((lens.x + lens.r) / cellW));
      const r0 = Math.max(0, Math.floor((lens.y - lens.r) / LINE_HEIGHT));
      const r1 = Math.min(rows - 1, Math.ceil((lens.y + lens.r) / LINE_HEIGHT));
      for (let row = r0; row <= r1; row++) {
        for (let col = c0; col <= c1; col++) {
          const cell = row * cols + col;
          const ch = CODE[cell % CODE.length];
          if (ch === ' ') continue;
          ctx.fillStyle = colors[cell];
          ctx.fillText(ch, col * cellW, row * LINE_HEIGHT + LINE_HEIGHT / 2);
        }
      }
      ctx.restore();

      ctx.strokeStyle = 'rgba(0,0,0,0.25)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(lens.x, lens.y, lens.r, 0, Math.PI * 2);
      ctx.stroke();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
      if (inside && !lens.inside && lens.r < 0.5) {
        lens.x = x;
        lens.y = y;
      }
      lens.inside = inside;
      lens.tx = x;
      lens.ty = y;
    };
    const onPointerLeave = () => {
      lens.inside = false;
    };

    const resizeObserver = new ResizeObserver(resize);

    Promise.all([loadImage(src), document.fonts.ready]).then(([loaded]) => {
      if (disposed || !loaded) return;
      img = loaded;
      resize();
      resizeObserver.observe(canvas);
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onPointerLeave);
      draw();
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [src]);

  return <canvas ref={canvasRef} className="stage__lens" aria-hidden="true" />;
}
