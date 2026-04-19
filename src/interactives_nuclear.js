/* global React, Interactive, FactCard */
const { useState: useS4, useEffect: useE4, useMemo: useM4, useRef: useR4 } = React;

// =============== Half-life Visualiser ===============
function HalfLifeViz() {
  const [halfLife, setHalfLife] = useS4(8); // days
  const isotopes = [
    { name: 'Polonium-214', value: 0.000164 / 86400, unit: 'days' },
    { name: 'Iodine-131', value: 8, unit: 'days' },
    { name: 'Cobalt-60', value: 5.27 * 365, unit: 'days' },
    { name: 'Carbon-14', value: 5730 * 365, unit: 'days' },
  ];
  const [selected, setSelected] = useS4(1); // I-131
  const chosen = isotopes[selected];
  const [t, setT] = useS4(0); // time in half-lives
  const [playing, setPlaying] = useS4(false);
  const atomCount = 100;
  const rafRef = useR4();

  useE4(() => {
    if (!playing) return;
    let last = Date.now();
    const step = () => {
      const now = Date.now();
      const dt = (now - last) / 1000;
      last = now;
      setT(prev => {
        const next = prev + dt * 0.4;
        if (next >= 5) { setPlaying(false); return 5; }
        return next;
      });
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [playing]);

  // Seed decay times for each atom (deterministic across t values)
  const decayTimes = useM4(() => {
    return Array.from({ length: atomCount }, () => -Math.log(1 - Math.random()) / Math.LN2);
  }, []);

  const remaining = decayTimes.filter(d => d > t).length;
  const fraction = Math.pow(0.5, t);
  const timeElapsed = t * chosen.value;
  const timeLabel = timeElapsed < 1 ? `${(timeElapsed * 24).toFixed(1)} h` :
                     timeElapsed < 365 ? `${timeElapsed.toFixed(1)} d` :
                     `${(timeElapsed / 365).toFixed(1)} y`;

  // Decay curve path
  const curvePath = useM4(() => {
    const W = 240, H = 120;
    let d = '';
    for (let i = 0; i <= 60; i++) {
      const tt = (i / 60) * 5;
      const y = H - (Math.pow(0.5, tt) * H);
      const x = (tt / 5) * W;
      d += (i === 0 ? 'M' : 'L') + x + ',' + y + ' ';
    }
    return d;
  }, []);

  return (
    <Interactive title="Half-life visualiser" badge="Simulation">
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 20 }}>
        <div>
          <h4 style={{ marginTop: 0, marginBottom: 8 }}>Remaining atoms</h4>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(10, 1fr)',
            gap: 4,
            padding: 12,
            background: 'var(--paper)',
            border: '1px solid var(--rule)',
            borderRadius: 6,
          }}>
            {decayTimes.map((d, i) => (
              <div key={i} className={"atom-dot" + (d < t ? ' decayed' : '')} />
            ))}
          </div>
          <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <FactCard label="Remaining" value={`${remaining} / 100`} />
            <FactCard label="Fraction" value={`${(fraction * 100).toFixed(1)}%`} />
          </div>
        </div>

        <div>
          <h4 style={{ marginTop: 0 }}>Decay curve</h4>
          <svg viewBox="0 0 260 140" style={{ width: '100%', border: '1px solid var(--rule)', borderRadius: 6, background: 'var(--paper)' }}>
            {/* Axes */}
            <line x1="10" y1="120" x2="250" y2="120" stroke="var(--ink-faint)" />
            <line x1="10" y1="10" x2="10" y2="120" stroke="var(--ink-faint)" />
            {/* half-life markers */}
            {[1, 2, 3, 4].map(n => {
              const x = 10 + (n / 5) * 240;
              return <line key={n} x1={x} y1="10" x2={x} y2="120" stroke="var(--rule)" strokeDasharray="2,3" />;
            })}
            <path d={curvePath} fill="none" stroke="var(--violet)" strokeWidth="2" transform="translate(10,0)" />
            {/* current */}
            <line
              x1={10 + (t / 5) * 240} y1="10"
              x2={10 + (t / 5) * 240} y2="120"
              stroke="var(--red)" strokeWidth="1.5"
            />
            <circle cx={10 + (t / 5) * 240} cy={120 - fraction * 110} r="4" fill="var(--red)" />
            {/* labels */}
            <text x="12" y="135" fontSize="9" fill="var(--ink-mute)" fontFamily="var(--font-mono)">0</text>
            <text x="245" y="135" fontSize="9" fill="var(--ink-mute)" fontFamily="var(--font-mono)">5t½</text>
            <text x="1" y="15" fontSize="9" fill="var(--ink-mute)" fontFamily="var(--font-mono)">N₀</text>
            <text x="1" y="120" fontSize="9" fill="var(--ink-mute)" fontFamily="var(--font-mono)">0</text>
          </svg>

          <div style={{ marginTop: 12 }}>
            <div className="hstack" style={{ justifyContent: 'space-between' }}>
              <label style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem' }}>Time (half-lives)</label>
              <span className="mono">{t.toFixed(2)} · {timeLabel}</span>
            </div>
            <input type="range" min="0" max="5" step="0.05" value={t} onChange={e => { setT(+e.target.value); setPlaying(false); }} />
          </div>

          <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
            <button className="btn primary" onClick={() => { if (t >= 5) setT(0); setPlaying(p => !p); }}>
              {playing ? '⏸ Pause' : '▶ Play'}
            </button>
            <button className="btn" onClick={() => { setT(0); setPlaying(false); }}>Reset</button>
          </div>

          <div style={{ marginTop: 14 }}>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.78rem', color: 'var(--ink-mute)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>Isotope</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
              {isotopes.map((iso, i) => (
                <button key={iso.name} className={"btn small " + (selected === i ? 'primary' : '')}
                        onClick={() => { setSelected(i); setT(0); setPlaying(false); }}>
                  {iso.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Interactive>
  );
}

// =============== Nuclear Decay Equation Builder ===============
function DecayBuilder() {
  const problems = [
    { parent: { mass: 238, num: 92, sym: 'U' }, mode: 'alpha', daughter: { mass: 234, num: 90, sym: 'Th' } },
    { parent: { mass: 226, num: 88, sym: 'Ra' }, mode: 'alpha', daughter: { mass: 222, num: 86, sym: 'Rn' } },
    { parent: { mass: 210, num: 84, sym: 'Po' }, mode: 'alpha', daughter: { mass: 206, num: 82, sym: 'Pb' } },
    { parent: { mass: 14, num: 6, sym: 'C' }, mode: 'beta', daughter: { mass: 14, num: 7, sym: 'N' } },
    { parent: { mass: 131, num: 53, sym: 'I' }, mode: 'beta', daughter: { mass: 131, num: 54, sym: 'Xe' } },
    { parent: { mass: 90, num: 38, sym: 'Sr' }, mode: 'beta', daughter: { mass: 90, num: 39, sym: 'Y' } },
  ];
  const [qi, setQi] = useS4(0);
  const p = problems[qi];
  const [mass, setMass] = useS4('');
  const [num, setNum] = useS4('');
  const [checked, setChecked] = useS4(false);

  useE4(() => { setMass(''); setNum(''); setChecked(false); }, [qi]);

  const correctMass = p.daughter.mass;
  const correctNum = p.daughter.num;
  const isRight = checked && +mass === correctMass && +num === correctNum;

  const emitted = p.mode === 'alpha'
    ? { mass: 4, num: 2, sym: 'He', label: 'α' }
    : { mass: 0, num: -1, sym: 'e', label: 'β⁻' };

  const NucSym = ({ mass, num, sym }) => (
    <span style={{ display: 'inline-flex', alignItems: 'center', fontFamily: 'var(--font-mono)', fontSize: '1.1em' }}>
      <span style={{ display: 'inline-flex', flexDirection: 'column', fontSize: '0.65em', lineHeight: 1, textAlign: 'right', marginRight: 2 }}>
        <span>{mass}</span>
        <span>{num < 0 ? '−1' : num}</span>
      </span>
      <span style={{ fontSize: '1.3em', fontWeight: 500 }}>{sym}</span>
    </span>
  );

  return (
    <Interactive title="Nuclear decay equation builder">
      <div className="row" style={{ marginBottom: 14, gap: 6, flexWrap: 'wrap' }}>
        {problems.map((_, i) => (
          <button key={i} className={"btn small " + (i === qi ? 'primary' : '')} onClick={() => setQi(i)}>
            {problems[i].parent.sym}-{problems[i].parent.mass} ({problems[i].mode})
          </button>
        ))}
      </div>

      <div style={{ padding: '24px 20px', background: 'var(--paper)', border: '1px solid var(--rule)', borderRadius: 6, textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
          <NucSym {...p.parent} />
          <span style={{ color: 'var(--ink-mute)' }}>→</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', fontFamily: 'var(--font-mono)' }}>
            <span style={{ display: 'inline-flex', flexDirection: 'column', fontSize: '0.72em', gap: 2, marginRight: 2 }}>
              <input type="number" value={mass} onChange={e => setMass(e.target.value)} placeholder="?"
                     style={{ width: 44, fontFamily: 'var(--font-mono)', textAlign: 'center', padding: '2px 3px',
                              borderColor: checked ? (+mass === correctMass ? 'var(--green)' : 'var(--red)') : 'var(--rule)' }} />
              <input type="number" value={num} onChange={e => setNum(e.target.value)} placeholder="?"
                     style={{ width: 44, fontFamily: 'var(--font-mono)', textAlign: 'center', padding: '2px 3px',
                              borderColor: checked ? (+num === correctNum ? 'var(--green)' : 'var(--red)') : 'var(--rule)' }} />
            </span>
            <span style={{ fontSize: '1.3em', fontWeight: 500, marginLeft: 6 }}>?</span>
          </span>
          <span style={{ color: 'var(--ink-mute)' }}>+</span>
          <NucSym {...emitted} />
        </div>

        <div style={{ marginTop: 20, fontSize: '0.85rem', fontFamily: 'var(--font-sans)', color: 'var(--ink-mute)' }}>
          Balance the mass number (top) and atomic number (bottom). The {p.mode === 'alpha' ? 'α particle' : 'β particle'} removes{' '}
          <strong>{p.mode === 'alpha' ? '4 mass & 2 protons' : '0 mass but +1 proton (neutron → proton + electron)'}</strong>.
        </div>

        <div className="row" style={{ marginTop: 14, justifyContent: 'center' }}>
          <button className="btn primary" onClick={() => setChecked(true)}>Check</button>
          <button className="btn" onClick={() => { setMass(''); setNum(''); setChecked(false); }}>Clear</button>
        </div>

        {checked && (
          <div className={"callout " + (isRight ? 'exp' : 'warn')} style={{ marginTop: 16, textAlign: 'left' }}>
            {isRight
              ? <><strong>Correct ✓</strong> — the daughter is <strong>{p.daughter.sym}-{p.daughter.mass}</strong> (atomic number {p.daughter.num}).</>
              : <><strong>Not balanced yet.</strong> Mass numbers must sum to {p.parent.mass}. Atomic numbers must sum to {p.parent.num}.</>
            }
          </div>
        )}
      </div>
    </Interactive>
  );
}

// =============== Fission vs Fusion Animated Diagram ===============
function FissionFusionDiagram() {
  const [mode, setMode] = useS4('fission');
  const [playing, setPlaying] = useS4(true);
  const [tick, setTick] = useS4(0);
  useE4(() => {
    if (!playing) return;
    const id = setInterval(() => setTick(t => (t + 1) % 120), 40);
    return () => clearInterval(id);
  }, [playing]);

  const t = tick / 120; // 0..1
  const phase = t < 0.4 ? 'approach' : t < 0.55 ? 'react' : 'spread';

  return (
    <Interactive title="Fission vs fusion — animated">
      <div className="row" style={{ marginBottom: 12, justifyContent: 'space-between' }}>
        <div className="seg">
          <button className={mode === 'fission' ? 'active' : ''} onClick={() => { setMode('fission'); setTick(0); }}>Fission</button>
          <button className={mode === 'fusion' ? 'active' : ''} onClick={() => { setMode('fusion'); setTick(0); }}>Fusion</button>
        </div>
        <button className="btn small" onClick={() => setPlaying(p => !p)}>{playing ? '⏸' : '▶'}</button>
      </div>

      <svg viewBox="0 0 400 180" style={{ width: '100%', border: '1px solid var(--rule)', borderRadius: 6, background: 'var(--paper)' }}>
        {mode === 'fission' && (() => {
          const incomingX = phase === 'approach' ? 20 + t * 400 : 180;
          const centerX = 200, centerY = 90;
          const splitOffset = phase === 'spread' ? (t - 0.55) * 200 : 0;
          return (
            <>
              {/* incoming neutron */}
              {phase === 'approach' && (
                <circle cx={incomingX} cy="90" r="4" fill="var(--ink-mute)" />
              )}
              {/* U-235 or daughters */}
              {phase !== 'spread' ? (
                <g>
                  <circle cx={centerX} cy={centerY} r="22" fill="var(--violet)" opacity="0.85" />
                  <text x={centerX} y={centerY + 4} textAnchor="middle" fill="white" fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">²³⁵U</text>
                </g>
              ) : (
                <g>
                  <circle cx={centerX - 40 - splitOffset * 0.5} cy={centerY - 15} r="16" fill="var(--blue)" opacity="0.85" />
                  <text x={centerX - 40 - splitOffset * 0.5} y={centerY - 11} textAnchor="middle" fill="white" fontFamily="var(--font-mono)" fontSize="9" fontWeight="600">Ba</text>
                  <circle cx={centerX + 40 + splitOffset * 0.5} cy={centerY + 15} r="14" fill="var(--green)" opacity="0.85" />
                  <text x={centerX + 40 + splitOffset * 0.5} y={centerY + 19} textAnchor="middle" fill="white" fontFamily="var(--font-mono)" fontSize="9" fontWeight="600">Kr</text>
                  {/* 3 neutrons */}
                  {[0, 1, 2].map(i => {
                    const angle = -Math.PI / 4 + (i * Math.PI / 4);
                    return (
                      <circle key={i}
                        cx={centerX + Math.cos(angle) * splitOffset * 2}
                        cy={centerY + Math.sin(angle) * splitOffset * 2}
                        r="3" fill="var(--ink-mute)" />
                    );
                  })}
                  {/* energy burst */}
                  {phase === 'react' && <circle cx={centerX} cy={centerY} r={40 * (1 - (t - 0.4) / 0.15)} fill="none" stroke="var(--amber)" strokeWidth="2" opacity="0.7" />}
                </g>
              )}
              <text x="200" y="170" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fill="var(--ink-mute)">
                n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n + energy
              </text>
            </>
          );
        })()}

        {mode === 'fusion' && (() => {
          const leftX = phase === 'approach' ? 40 + t * 350 : 180;
          const rightX = phase === 'approach' ? 360 - t * 350 : 220;
          return (
            <>
              {phase !== 'spread' ? (
                <>
                  <circle cx={leftX} cy="90" r="14" fill="var(--blue)" opacity="0.85" />
                  <text x={leftX} y="94" textAnchor="middle" fill="white" fontFamily="var(--font-mono)" fontSize="9" fontWeight="600">²H</text>
                  <circle cx={rightX} cy="90" r="16" fill="var(--blue)" opacity="0.85" />
                  <text x={rightX} y="94" textAnchor="middle" fill="white" fontFamily="var(--font-mono)" fontSize="9" fontWeight="600">³H</text>
                </>
              ) : (
                <>
                  <circle cx="190" cy="90" r="22" fill="var(--amber)" opacity="0.9" />
                  <text x="190" y="94" textAnchor="middle" fill="white" fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">⁴He</text>
                  <circle cx={230 + (t - 0.55) * 200} cy="90" r="4" fill="var(--ink-mute)" />
                  <circle cx="190" cy="90" r={40 * (1 - (t - 0.55) / 0.3)} fill="none" stroke="var(--amber)" strokeWidth="2" opacity="0.7" />
                </>
              )}
              <text x="200" y="170" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fill="var(--ink-mute)">
                ²H + ³H → ⁴He + n + energy
              </text>
            </>
          );
        })()}
      </svg>
    </Interactive>
  );
}

Object.assign(window, { HalfLifeViz, DecayBuilder, FissionFusionDiagram });
