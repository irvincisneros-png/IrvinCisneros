/* global React */
const { useState: useS2, useEffect: useE2, useMemo: useM2, useRef: useR2 } = React;

// =============== Equation Balancer ===============
function EquationBalancer() {
  const equations = [
    { id: 'h2o', reactants: [{ formula: 'H₂', atoms: { H: 2 } }, { formula: 'O₂', atoms: { O: 2 } }], products: [{ formula: 'H₂O', atoms: { H: 2, O: 1 } }], answer: [2, 1, 2] },
    { id: 'nacl', reactants: [{ formula: 'Na', atoms: { Na: 1 } }, { formula: 'Cl₂', atoms: { Cl: 2 } }], products: [{ formula: 'NaCl', atoms: { Na: 1, Cl: 1 } }], answer: [2, 1, 2] },
    { id: 'mgo', reactants: [{ formula: 'Mg', atoms: { Mg: 1 } }, { formula: 'O₂', atoms: { O: 2 } }], products: [{ formula: 'MgO', atoms: { Mg: 1, O: 1 } }], answer: [2, 1, 2] },
    { id: 'methane', reactants: [{ formula: 'CH₄', atoms: { C: 1, H: 4 } }, { formula: 'O₂', atoms: { O: 2 } }], products: [{ formula: 'CO₂', atoms: { C: 1, O: 2 } }, { formula: 'H₂O', atoms: { H: 2, O: 1 } }], answer: [1, 2, 1, 2] },
    { id: 'alhcl', reactants: [{ formula: 'Al', atoms: { Al: 1 } }, { formula: 'HCl', atoms: { H: 1, Cl: 1 } }], products: [{ formula: 'AlCl₃', atoms: { Al: 1, Cl: 3 } }, { formula: 'H₂', atoms: { H: 2 } }], answer: [2, 6, 2, 3] },
  ];
  const [qi, setQi] = useS2(0);
  const eq = equations[qi];
  const totalTerms = eq.reactants.length + eq.products.length;
  const [coeffs, setCoeffs] = useS2(() => Array(totalTerms).fill(1));
  useE2(() => { setCoeffs(Array(totalTerms).fill(1)); }, [qi]);

  const tally = (terms, startOffset) => {
    const counts = {};
    terms.forEach((t, i) => {
      const c = coeffs[startOffset + i];
      Object.entries(t.atoms).forEach(([el, n]) => {
        counts[el] = (counts[el] || 0) + c * n;
      });
    });
    return counts;
  };
  const rCounts = tally(eq.reactants, 0);
  const pCounts = tally(eq.products, eq.reactants.length);
  const allElements = Array.from(new Set([...Object.keys(rCounts), ...Object.keys(pCounts)]));

  const balanced = allElements.every(el => (rCounts[el] || 0) === (pCounts[el] || 0));
  const correctAnswer = coeffs.join(',') === eq.answer.join(',');

  const adj = (i, delta) => {
    setCoeffs(c => {
      const n = [...c];
      n[i] = Math.max(1, Math.min(10, n[i] + delta));
      return n;
    });
  };

  const renderTerm = (term, idx) => (
    <span key={idx} style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
      <button className="btn small" style={{ padding: '2px 6px', minWidth: 26, fontFamily: 'var(--font-mono)', background: coeffs[idx] > 1 ? 'var(--blue-soft)' : 'var(--paper)' }}
              onClick={() => adj(idx, 1)}
              onContextMenu={(e) => { e.preventDefault(); adj(idx, -1); }}>
        {coeffs[idx]}
      </button>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1em' }}>{term.formula}</span>
    </span>
  );

  return (
    <Interactive title="Equation balancer — click coefficients">
      <div className="row" style={{ marginBottom: 16, gap: 6, flexWrap: 'wrap' }}>
        {equations.map((e, i) => (
          <button key={e.id} className={"btn small " + (i === qi ? 'primary' : '')} onClick={() => setQi(i)}>
            {e.id}
          </button>
        ))}
      </div>

      <div style={{ padding: '20px 10px', background: 'var(--paper)', border: '1px solid var(--rule)', borderRadius: 6, textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          {eq.reactants.map((t, i) => (
            <React.Fragment key={i}>
              {renderTerm(t, i)}
              {i < eq.reactants.length - 1 && <span style={{ fontFamily: 'var(--font-mono)' }}>+</span>}
            </React.Fragment>
          ))}
          <span style={{ fontSize: '1.3em', color: 'var(--ink-mute)' }}>→</span>
          {eq.products.map((t, i) => (
            <React.Fragment key={i}>
              {renderTerm(t, eq.reactants.length + i)}
              {i < eq.products.length - 1 && <span style={{ fontFamily: 'var(--font-mono)' }}>+</span>}
            </React.Fragment>
          ))}
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--ink-mute)', marginTop: 10, fontFamily: 'var(--font-sans)' }}>
          Left-click to increase · Right-click to decrease
        </div>
      </div>

      <table className="notebook" style={{ marginTop: 20 }}>
        <thead>
          <tr>
            <th>Element</th>
            <th>Reactants</th>
            <th>Products</th>
            <th>Balanced?</th>
          </tr>
        </thead>
        <tbody>
          {allElements.map(el => {
            const r = rCounts[el] || 0;
            const p = pCounts[el] || 0;
            const ok = r === p;
            return (
              <tr key={el}>
                <td style={{ fontFamily: 'var(--font-mono)' }}>{el}</td>
                <td className="mono">{r}</td>
                <td className="mono">{p}</td>
                <td style={{ color: ok ? 'var(--green)' : 'var(--red)', fontWeight: 600 }}>
                  {ok ? '✓' : '✗'}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {balanced && (
        <div className="callout exp" style={{ marginTop: 14 }}>
          <strong>Balanced ✓</strong> — every atom type has the same count on both sides. Mass is conserved.
          {!correctAnswer && <div style={{ marginTop: 4, fontSize: '0.88rem' }}>Note: your coefficients aren't in the lowest ratio. Try dividing them by a common factor.</div>}
        </div>
      )}
    </Interactive>
  );
}

// =============== pH Scale Explorer ===============
function PHExplorer() {
  const substances = [
    { name: 'Battery acid', ph: 0.5 },
    { name: 'Lemon juice', ph: 2 },
    { name: 'Vinegar', ph: 3 },
    { name: 'Coffee', ph: 5 },
    { name: 'Rainwater', ph: 5.5 },
    { name: 'Pure water', ph: 7 },
    { name: 'Blood', ph: 7.4 },
    { name: 'Baking soda', ph: 9 },
    { name: 'Soap', ph: 10 },
    { name: 'Bleach', ph: 13 },
  ];
  const [ph, setPh] = useS2(7);

  const colorFor = (v) => {
    // Universal indicator colour approximation
    if (v < 2) return 'oklch(50% 0.2 25)';
    if (v < 4) return 'oklch(65% 0.2 35)';
    if (v < 6) return 'oklch(72% 0.18 70)';
    if (v < 7) return 'oklch(78% 0.18 100)';
    if (v < 8) return 'oklch(72% 0.18 140)';
    if (v < 10) return 'oklch(60% 0.16 180)';
    if (v < 12) return 'oklch(50% 0.18 260)';
    return 'oklch(40% 0.18 300)';
  };
  const nature = ph < 6.5 ? 'Acidic' : ph > 7.5 ? 'Basic (Alkaline)' : 'Neutral';

  return (
    <Interactive title="pH scale explorer">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 24 }}>
        <div>
          {/* Test tube */}
          <svg viewBox="0 0 100 200" style={{ width: 90, display: 'block', margin: '0 auto' }}>
            <path d="M 30 10 L 30 170 Q 30 190 50 190 Q 70 190 70 170 L 70 10 Z"
                  fill="var(--paper)" stroke="var(--ink-2)" strokeWidth="1.5" />
            <path d="M 34 70 L 34 170 Q 34 186 50 186 Q 66 186 66 170 L 66 70 Z"
                  fill={colorFor(ph)} opacity="0.85" />
            {/* meniscus */}
            <ellipse cx="50" cy="70" rx="16" ry="3" fill={colorFor(ph)} opacity="0.95" />
          </svg>
          <div style={{ textAlign: 'center', marginTop: 8 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '2rem', fontWeight: 600 }}>{ph.toFixed(1)}</div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', color: 'var(--ink-mute)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{nature}</div>
          </div>
        </div>

        <div>
          {/* Scale visual */}
          <div style={{ position: 'relative', height: 40, borderRadius: 4, overflow: 'hidden', marginBottom: 8,
                        background: 'linear-gradient(to right, oklch(50% 0.2 25), oklch(72% 0.18 70), oklch(78% 0.18 100), oklch(72% 0.18 140), oklch(50% 0.18 260), oklch(40% 0.18 300))',
                        border: '1px solid var(--rule)' }}>
            <div style={{ position: 'absolute', left: `${(ph/14)*100}%`, top: 0, bottom: 0, width: 2, background: 'var(--ink)', transform: 'translateX(-1px)' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-mute)' }}>
            {[0,2,4,6,7,8,10,12,14].map(n => <span key={n}>{n}</span>)}
          </div>
          <input type="range" min="0" max="14" step="0.1" value={ph} onChange={e => setPh(+e.target.value)} style={{ marginTop: 10 }} />

          <h4 style={{ marginTop: 20 }}>Match to a substance</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
            {substances.map(s => {
              const active = Math.abs(s.ph - ph) < 0.35;
              return (
                <button key={s.name} className={"btn small " + (active ? 'primary' : '')}
                        onClick={() => setPh(s.ph)}
                        style={{ justifyContent: 'space-between', display: 'flex' }}>
                  <span>{s.name}</span>
                  <span className="mono" style={{ opacity: 0.7 }}>pH {s.ph}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </Interactive>
  );
}

// =============== Reaction Classifier (drag-free, click to sort) ===============
function ReactionClassifier() {
  const initial = [
    { eq: '2KClO₃ → 2KCl + 3O₂', type: 'decomposition' },
    { eq: 'Fe + CuSO₄ → FeSO₄ + Cu', type: 'displacement' },
    { eq: 'H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O', type: 'neutralisation' },
    { eq: 'N₂ + 3H₂ → 2NH₃', type: 'synthesis' },
    { eq: '2H₂O → 2H₂ + O₂', type: 'decomposition' },
    { eq: 'Mg + 2HCl → MgCl₂ + H₂', type: 'displacement' },
    { eq: '2Mg + O₂ → 2MgO', type: 'synthesis' },
    { eq: 'HCl + NaOH → NaCl + H₂O', type: 'neutralisation' },
  ];
  const [picks, setPicks] = useS2({});
  const [checked, setChecked] = useS2(false);

  const types = ['synthesis', 'decomposition', 'displacement', 'neutralisation'];
  const typeLabel = { synthesis: 'Synthesis', decomposition: 'Decomposition', displacement: 'Displacement', neutralisation: 'Neutralisation' };
  const typeColor = { synthesis: 'var(--green)', decomposition: 'var(--amber)', displacement: 'var(--blue)', neutralisation: 'var(--violet)' };

  const allPicked = initial.every((_, i) => picks[i]);
  const correctCount = initial.filter((r, i) => picks[i] === r.type).length;

  return (
    <Interactive title="Classify the reactions" badge="Drag-and-drop">
      <p style={{ marginTop: 0 }}>Tap a reaction, then tap the reaction type it belongs to.</p>
      <div style={{ display: 'grid', gap: 10, marginBottom: 16 }}>
        {initial.map((r, i) => {
          const pick = picks[i];
          const correct = checked && pick === r.type;
          const wrong = checked && pick && pick !== r.type;
          return (
            <div key={i} style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto',
              gap: 12,
              padding: '10px 14px',
              background: 'var(--paper)',
              border: '1px solid ' + (correct ? 'var(--green)' : wrong ? 'var(--red)' : 'var(--rule)'),
              borderRadius: 6,
              alignItems: 'center',
            }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem' }}>{r.eq}</span>
              <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                {types.map(t => (
                  <button key={t}
                          className="btn small"
                          onClick={() => setPicks(p => ({ ...p, [i]: t }))}
                          style={{
                            background: pick === t ? typeColor[t] : 'var(--paper-2)',
                            color: pick === t ? 'white' : 'var(--ink-2)',
                            borderColor: pick === t ? typeColor[t] : 'var(--rule)',
                            fontSize: '0.72rem',
                          }}>
                    {typeLabel[t]}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="row">
        <button className="btn primary" disabled={!allPicked} onClick={() => setChecked(true)}>Check</button>
        <button className="btn" onClick={() => { setPicks({}); setChecked(false); }}>Reset</button>
        {checked && <span className="muted" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem' }}>Score: {correctCount} / {initial.length}</span>}
      </div>
    </Interactive>
  );
}

Object.assign(window, { EquationBalancer, PHExplorer, ReactionClassifier });
