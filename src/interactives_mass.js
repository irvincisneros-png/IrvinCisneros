/* global React */
// Interactive: Mass-conservation balance
// Shows a sealed flask, user can choose between open/closed, drop reactants, see mass
const { useState: useS1, useEffect: useE1, useRef: useR1 } = React;

function MassBalance() {
  const [mode, setMode] = useS1('closed'); // closed | open
  const [phase, setPhase] = useS1('setup'); // setup | mixed | finished
  const mH = 10.0; // NaHCO3 (baking soda) mass g
  const mV = 50.0; // vinegar mass g
  const flaskMass = 150.0;
  const lostToGas = 5.2; // CO2 escapes in open system

  const totalBefore = flaskMass + mH + mV;
  const totalAfter = mode === 'open' ? totalBefore - lostToGas : totalBefore;

  const reset = () => setPhase('setup');
  const start = () => {
    setPhase('mixed');
    setTimeout(() => setPhase('finished'), 1800);
  };

  // Bubble animation
  const bubbles = Array.from({ length: 18 }, (_, i) => i);

  return (
    <Interactive title="Conservation of mass — open vs closed system">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' }}>
        <div>
          <div className="seg" style={{ marginBottom: 14 }}>
            <button className={mode === 'closed' ? 'active' : ''} onClick={() => { setMode('closed'); reset(); }}>Closed (sealed)</button>
            <button className={mode === 'open' ? 'active' : ''} onClick={() => { setMode('open'); reset(); }}>Open (uncapped)</button>
          </div>

          <svg viewBox="0 0 200 220" style={{ width: '100%', maxWidth: 260, display: 'block', margin: '0 auto' }}>
            {/* flask neck */}
            <rect x="88" y="20" width="24" height="32" fill="var(--paper)" stroke="var(--ink-2)" strokeWidth="1.5" />
            {/* stopper (closed only) */}
            {mode === 'closed' && <rect x="82" y="14" width="36" height="12" rx="2" fill="var(--amber)" stroke="var(--ink-2)" strokeWidth="1.2" />}
            {/* flask body */}
            <path d="M 88 52 L 88 100 L 50 190 Q 50 200 60 200 L 140 200 Q 150 200 150 190 L 112 100 L 112 52 Z"
                  fill="var(--paper)" stroke="var(--ink-2)" strokeWidth="1.5" />
            {/* liquid */}
            <path d="M 68 155 L 65 190 Q 65 196 71 196 L 129 196 Q 135 196 135 190 L 132 155 Z"
                  fill={phase === 'setup' ? 'oklch(85% 0.04 85)' : 'oklch(80% 0.06 70)'} opacity="0.7" />
            {/* baking soda powder */}
            {phase === 'setup' && (
              <g>
                <ellipse cx="100" cy="170" rx="16" ry="3" fill="oklch(94% 0.01 85)" />
                <circle cx="94" cy="168" r="1.5" fill="oklch(80% 0.01 85)" />
                <circle cx="104" cy="169" r="1.2" fill="oklch(80% 0.01 85)" />
                <circle cx="100" cy="167" r="1" fill="oklch(80% 0.01 85)" />
              </g>
            )}
            {/* bubbles */}
            {phase !== 'setup' && bubbles.map(i => {
              const x = 65 + (i * 37 % 65);
              const delay = i * 0.1;
              return (
                <circle key={i} cx={x} cy="180" r={1.5 + (i % 3)} fill="white" opacity="0.8">
                  <animate attributeName="cy" from="185" to="140" dur="1.2s" begin={`${delay}s`} repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.8" to="0" dur="1.2s" begin={`${delay}s`} repeatCount="indefinite" />
                </circle>
              );
            })}
            {/* escaping gas in open mode */}
            {mode === 'open' && phase !== 'setup' && bubbles.slice(0, 8).map(i => {
              const x = 90 + (i * 13 % 24);
              const delay = i * 0.25;
              return (
                <circle key={"e"+i} cx={x} cy="40" r="2" fill="var(--ink-faint)" opacity="0.5">
                  <animate attributeName="cy" from="50" to="0" dur="2s" begin={`${delay}s`} repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.6" to="0" dur="2s" begin={`${delay}s`} repeatCount="indefinite" />
                </circle>
              );
            })}
            {/* balance */}
            <line x1="10" y1="210" x2="190" y2="210" stroke="var(--ink-2)" strokeWidth="1.5" />
            <rect x="30" y="204" width="140" height="4" fill="var(--ink-2)" />
          </svg>
        </div>

        <div>
          <h4 style={{ marginTop: 0 }}>Reaction</h4>
          <div className="eq-block" style={{ fontSize: '0.92em', marginTop: 4 }}>
            NaHCO₃(s) + CH₃COOH(aq) → NaCH₃COO(aq) + H₂O(l) + CO₂(g)
          </div>
          <p style={{ fontSize: '0.9rem', marginTop: 10 }}>
            Baking soda + vinegar produces carbon dioxide gas. Whether mass changes depends on whether the CO₂ can escape.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14 }}>
            <FactCard label="Mass before" value={totalBefore.toFixed(1) + " g"} />
            <FactCard label="Mass after"
              value={phase === 'finished' ? totalAfter.toFixed(1) + " g" : "—"} />
          </div>

          {phase === 'finished' && (
            <div className="callout" style={{ marginTop: 14 }}>
              <strong style={{ color: mode === 'closed' ? 'var(--green)' : 'var(--red)' }}>
                {mode === 'closed' ? 'Mass unchanged ✓' : `Mass decreased by ${lostToGas} g`}
              </strong>
              <div style={{ fontSize: '0.88rem', marginTop: 6 }}>
                {mode === 'closed'
                  ? "CO₂ stays trapped inside the sealed flask, so every atom is still on the balance. Mass is conserved."
                  : "CO₂ escaped into the atmosphere. Mass is still conserved if we could weigh the gas — but the balance only sees what's left."}
              </div>
            </div>
          )}

          <div className="row" style={{ marginTop: 16 }}>
            {phase === 'setup'
              ? <button className="btn primary" onClick={start}>Mix reactants</button>
              : <button className="btn" onClick={reset}>Reset</button>}
          </div>
        </div>
      </div>
    </Interactive>
  );
}

Object.assign(window, { MassBalance });
