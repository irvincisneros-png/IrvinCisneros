/* global React, Interactive, FactCard */
const { useState: useS3, useEffect: useE3, useRef: useR3 } = React;

// =============== Reaction Rate Sandbox ===============
// Particles colliding in a box; user controls temp/conc/surface-area/catalyst
function RateSandbox() {
  const [temp, setTemp] = useS3(40);      // 0–100
  const [conc, setConc] = useS3(20);      // particle count 10–60
  const [surface, setSurface] = useS3('chunks'); // chunks | powder
  const [catalyst, setCatalyst] = useS3(false);
  const canvasRef = useR3(null);
  const stateRef = useR3({ particles: [], solids: [], products: 0, frame: 0 });
  const [products, setProducts] = useS3(0);
  const [elapsed, setElapsed] = useS3(0);
  const startRef = useR3(Date.now());

  // Initialise particles when conc changes
  useE3(() => {
    const W = 400, H = 260;
    const parts = [];
    for (let i = 0; i < conc; i++) {
      parts.push({
        x: 30 + Math.random() * (W - 60),
        y: 30 + Math.random() * (H - 60),
        vx: (Math.random() - 0.5),
        vy: (Math.random() - 0.5),
      });
    }
    // Solids (marble chips or powder)
    const solids = [];
    if (surface === 'chunks') {
      for (let i = 0; i < 4; i++) solids.push({ x: 60 + i * 80, y: H - 30, r: 16 });
    } else {
      for (let i = 0; i < 24; i++) solids.push({ x: 40 + (i % 12) * 30, y: H - 30 - Math.floor(i/12)*20, r: 5 });
    }
    stateRef.current.particles = parts;
    stateRef.current.solids = solids;
    stateRef.current.products = 0;
    setProducts(0);
    startRef.current = Date.now();
    setElapsed(0);
  }, [conc, surface]);

  // Animation loop
  useE3(() => {
    let raf;
    const tick = () => {
      const ctx = canvasRef.current?.getContext('2d');
      if (!ctx) { raf = requestAnimationFrame(tick); return; }
      const W = 400, H = 260;
      const st = stateRef.current;
      st.frame++;
      ctx.clearRect(0, 0, W, H);

      // bg grid
      ctx.strokeStyle = 'rgba(128,128,128,0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 20) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += 20) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

      // Speed multiplier by temp
      const speedMul = 0.3 + (temp / 100) * 2.5;

      // Draw solids
      st.solids.forEach(s => {
        if (s.r <= 0) return;
        ctx.fillStyle = 'oklch(50% 0.02 85)';
        ctx.strokeStyle = 'oklch(30% 0.02 85)';
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });

      // Draw + move particles
      const threshold = catalyst ? 0.4 : 0.7; // activation "energy" threshold
      st.particles.forEach(p => {
        p.x += p.vx * speedMul;
        p.y += p.vy * speedMul;
        if (p.x < 8 || p.x > W - 8) p.vx *= -1;
        if (p.y < 8 || p.y > H - 8) p.vy *= -1;

        // Collide with solids
        for (const s of st.solids) {
          if (s.r <= 0) continue;
          const dx = p.x - s.x, dy = p.y - s.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < s.r + 4) {
            // reaction chance = depends on speed*catalyst
            const v = Math.sqrt(p.vx * p.vx + p.vy * p.vy) * speedMul;
            if (v > threshold && Math.random() < 0.15) {
              st.products++;
              // shrink solid slightly
              s.r -= 0.12;
              // reset particle
              p.x = 20 + Math.random() * (W - 40);
              p.y = 20;
              p.vx = (Math.random() - 0.5);
              p.vy = (Math.random() - 0.5);
            } else {
              // bounce
              p.vx = dx / d * Math.abs(p.vx) * 1.02;
              p.vy = dy / d * Math.abs(p.vy) * 1.02;
            }
            break;
          }
        }

        ctx.fillStyle = 'oklch(55% 0.15 240)';
        ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fill();
      });

      if (st.frame % 6 === 0) {
        setProducts(st.products);
        setElapsed(((Date.now() - startRef.current) / 1000));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [temp, catalyst]);

  const reset = () => {
    const st = stateRef.current;
    st.products = 0;
    setProducts(0);
    startRef.current = Date.now();
    setElapsed(0);
    // regenerate solids
    const H = 260;
    if (surface === 'chunks') {
      st.solids = Array.from({ length: 4 }, (_, i) => ({ x: 60 + i * 80, y: H - 30, r: 16 }));
    } else {
      st.solids = Array.from({ length: 24 }, (_, i) => ({ x: 40 + (i % 12) * 30, y: H - 30 - Math.floor(i/12)*20, r: 5 }));
    }
  };

  const rate = elapsed > 0 ? (products / elapsed).toFixed(1) : '0.0';

  return (
    <Interactive title="Reaction rate sandbox" badge="Simulation">
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 20 }}>
        <div>
          <canvas ref={canvasRef} width="400" height="260" style={{ width: '100%', border: '1px solid var(--rule)', borderRadius: 6, background: 'var(--paper)', display: 'block' }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 10 }}>
            <FactCard label="Products made" value={products} />
            <FactCard label="Time (s)" value={elapsed.toFixed(1)} />
            <FactCard label="Rate (/s)" value={rate} />
          </div>
        </div>

        <div>
          <div style={{ marginBottom: 14 }}>
            <div className="hstack" style={{ justifyContent: 'space-between' }}>
              <label style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem' }}>Temperature</label>
              <span className="mono" style={{ fontSize: '0.85rem' }}>{temp}°C</span>
            </div>
            <input type="range" min="0" max="100" value={temp} onChange={e => setTemp(+e.target.value)} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <div className="hstack" style={{ justifyContent: 'space-between' }}>
              <label style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem' }}>Acid concentration (particles)</label>
              <span className="mono" style={{ fontSize: '0.85rem' }}>{conc}</span>
            </div>
            <input type="range" min="10" max="60" value={conc} onChange={e => setConc(+e.target.value)} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', marginBottom: 4 }}>Surface area</div>
            <div className="seg">
              <button className={surface === 'chunks' ? 'active' : ''} onClick={() => setSurface('chunks')}>Chunks</button>
              <button className={surface === 'powder' ? 'active' : ''} onClick={() => setSurface('powder')}>Powder</button>
            </div>
          </div>
          <div style={{ marginBottom: 14 }}>
            <label className="hstack" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={catalyst} onChange={e => setCatalyst(e.target.checked)} />
              <span>Add catalyst (lowers activation energy)</span>
            </label>
          </div>
          <button className="btn" onClick={reset}>Reset timer</button>

          <div className="callout note" style={{ marginTop: 18, fontSize: '0.85rem' }}>
            <strong>Collision theory in action.</strong> Faster particles (higher temp), more particles (higher conc), more exposed surface, or a catalyst all create more successful collisions per second.
          </div>
        </div>
      </div>
    </Interactive>
  );
}

Object.assign(window, { RateSandbox });
