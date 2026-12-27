/* Osama Mustafa Dammag — Background Canvas */

(() => {
  'use strict';

  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = reducedMotionQuery.matches;

  const NODE_COUNT = 32;
  const LINK_DIST = 142;
  const LINK_DIST_SQ = LINK_DIST * LINK_DIST;
  const MAX_DPR = 1.5;

  let width = 0;
  let height = 0;
  let nodes = [];
  let rafId = null;
  let resizeTimer = null;

  function createNodes(w, h) {
    const list = new Array(NODE_COUNT);
    for (let i = 0; i < NODE_COUNT; i++) {
      const isIndigo = i % 3 === 0;
      list[i] = {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.26,
        vy: (Math.random() - 0.5) * 0.26,
        r: Math.random() * 1.3 + 0.85,
        indigo: isIndigo
      };
    }
    return list;
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (!nodes.length) {
      nodes = createNodes(width, height);
    } else {
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (n.x > width) n.x = Math.random() * width;
        if (n.y > height) n.y = Math.random() * height;
      }
    }

    if (reduced) {
      drawFrame(false);
    }
  }

  function drawFrame(advance) {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.dataset.theme === 'light';

    for (let i = 0; i < nodes.length; i++) {
      const p = nodes[i];

      if (advance) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x <= 0) {
          p.x = 0;
          p.vx *= -1;
        } else if (p.x >= width) {
          p.x = width;
          p.vx *= -1;
        }
        if (p.y <= 0) {
          p.y = 0;
          p.vy *= -1;
        } else if (p.y >= height) {
          p.y = height;
          p.vy *= -1;
        }
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const q = nodes[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const d2 = dx * dx + dy * dy;

        if (d2 < LINK_DIST_SQ) {
          const ratio = 1 - Math.sqrt(d2) / LINK_DIST;
          const alpha = (ratio * (isLight ? 0.19 : 0.13)).toFixed(3);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = isLight
            ? (p.indigo || q.indigo
                ? `rgba(79, 70, 229, ${alpha})`
                : `rgba(2, 132, 199, ${alpha})`)
            : (p.indigo || q.indigo
                ? `rgba(129, 140, 248, ${alpha})`
                : `rgba(56, 189, 248, ${alpha})`);
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = isLight
        ? (p.indigo ? 'rgba(79, 70, 229, 0.36)' : 'rgba(2, 132, 199, 0.38)')
        : (p.indigo ? 'rgba(129, 140, 248, 0.48)' : 'rgba(56, 189, 248, 0.46)');
      ctx.fill();
    }
  }

  function loop() {
    drawFrame(true);
    rafId = requestAnimationFrame(loop);
  }

  function start() {
    if (reduced || document.hidden || rafId !== null) return;
    rafId = requestAnimationFrame(loop);
  }

  function stop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  window.addEventListener(
    'resize',
    () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 100);
    },
    { passive: true }
  );

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  });

  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', (e) => {
      reduced = e.matches;
      if (reduced) {
        stop();
        drawFrame(false);
      } else {
        start();
      }
    });
  }

  window.addEventListener('omd-theme-change', () => { if (reduced) drawFrame(false); });
  resize();
  if (reduced) {
    drawFrame(false);
  } else {
    start();
  }
})();
