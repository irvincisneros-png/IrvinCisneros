/* global React, ChapterHeader, SectionHead, Callout, SectionFooter, Eq, FactCard, Quiz, EquationBalancer, PHExplorer, ReactionClassifier */

function Section_6_2_1({ nav, done, toggle, scores, setScores }) {
  const questions = [
    { q: "What does IUPAC stand for?", options: ["International Union of Pure and Applied Chemistry", "Institute of Universal Periodic Atomic Compounds", "International Usage of Polymers and Compounds", "Independent Union of Public Atomic Chemists"], correct: 0, explain: "IUPAC sets the standard naming rules for chemicals worldwide." },
    { q: "What is the correct formula for aluminium oxide?", options: ["AlO", "Al₂O", "Al₂O₃", "AlO₃"], correct: 2, explain: "Al³⁺ and O²⁻ swap charges → Al₂O₃." },
    { q: "Which naming rule applies only to covalent compounds?", options: ["Ending in '-ide'", "Using Greek prefixes (mono-, di-, tri-)", "Listing metal first", "Using Roman numerals"], correct: 1, explain: "Greek prefixes indicate atom counts in covalent compounds." },
    { q: "What is the formula for calcium chloride?", options: ["CaCl", "Ca₂Cl", "CaCl₂", "Ca₂Cl₃"], correct: 2, explain: "Ca²⁺ balances two Cl⁻." },
  ];
  return (
    <>
      <SectionHead id="6.2.1" title="IUPAC naming & chemical formulae" />
      <p>IUPAC — the <strong>International Union of Pure and Applied Chemistry</strong> — provides standardised rules so chemists around the world can clearly communicate about chemicals.</p>

      <h3>Two main compound types</h3>
      <ul>
        <li><strong>Ionic</strong> — metal + non-metal, held together by electrostatic attraction between ions.</li>
        <li><strong>Covalent</strong> — non-metal + non-metal, held together by shared electrons.</li>
      </ul>

      <h3>Naming ionic compounds</h3>
      <ol>
        <li>Metal (cation) comes first.</li>
        <li>Non-metal (anion) second, ending in <em>-ide</em>.</li>
        <li>For transition metals with variable charges, use Roman numerals: iron(II), iron(III).</li>
      </ol>
      <div className="fact-grid">
        <FactCard label="NaCl" value="sodium chloride" />
        <FactCard label="MgO" value="magnesium oxide" />
        <FactCard label="FeCl₃" value="iron(III) chloride" />
      </div>

      <h3>Writing formulae: the 'swap and drop'</h3>
      <p>The total positive charge must equal the total negative charge. Swap the charges as subscripts, then simplify.</p>
      <Eq block>Aluminium oxide: Al³⁺ + O²⁻  →  Al₂O₃</Eq>

      <h3>Polyatomic ions you should know</h3>
      <table className="notebook">
        <thead><tr><th>Name</th><th>Formula</th><th>Charge</th></tr></thead>
        <tbody>
          <tr><td>Hydroxide</td><td>OH</td><td>1−</td></tr>
          <tr><td>Nitrate</td><td>NO₃</td><td>1−</td></tr>
          <tr><td>Carbonate</td><td>CO₃</td><td>2−</td></tr>
          <tr><td>Sulfate</td><td>SO₄</td><td>2−</td></tr>
          <tr><td>Phosphate</td><td>PO₄</td><td>3−</td></tr>
          <tr><td>Ammonium</td><td>NH₄</td><td>1+</td></tr>
        </tbody>
      </table>

      <h3>Naming covalent compounds</h3>
      <p>Greek prefixes indicate the number of atoms.</p>
      <table className="notebook">
        <thead><tr><th>Prefix</th><th>Number</th><th>Prefix</th><th>Number</th></tr></thead>
        <tbody>
          <tr><td>mono-</td><td>1</td><td>tetra-</td><td>4</td></tr>
          <tr><td>di-</td><td>2</td><td>penta-</td><td>5</td></tr>
          <tr><td>tri-</td><td>3</td><td>hexa-</td><td>6</td></tr>
        </tbody>
      </table>
      <div className="fact-grid">
        <FactCard label="CO" value="carbon monoxide" />
        <FactCard label="CO₂" value="carbon dioxide" />
        <FactCard label="SF₆" value="sulfur hexafluoride" />
      </div>

      <Quiz sectionId="6.2.1" questions={questions} setScores={setScores} scores={scores} />
      <SectionFooter sectionId="6.2.1" done={done} toggle={toggle} nav={nav} />
    </>
  );
}

function Section_6_2_2({ nav, done, toggle, scores, setScores }) {
  const questions = [
    { q: "What is the state symbol for aqueous (dissolved in water)?", options: ["(s)", "(l)", "(g)", "(aq)"], correct: 3, explain: "(aq) means 'aqueous', i.e. dissolved in water." },
    { q: "When balancing an equation, what must you never change?", options: ["Coefficients", "Subscripts", "State symbols", "The arrow direction"], correct: 1, explain: "Subscripts define the substance — changing them makes it a different chemical." },
    { q: "What products form when a metal reacts with an acid?", options: ["Salt + oxygen", "Salt + water", "Salt + hydrogen gas", "Salt + carbon dioxide"], correct: 2, explain: "metal + acid → salt + hydrogen gas." },
  ];
  return (
    <>
      <SectionHead id="6.2.2" title="Representing and balancing equations" />
      <p>Chemical reactions can be represented as <strong>word equations</strong>, <strong>chemical (symbol) equations</strong>, or <strong>balanced chemical equations</strong> — where each atom type has the same count on both sides.</p>

      <h3>State symbols</h3>
      <table className="notebook">
        <thead><tr><th>Symbol</th><th>State</th></tr></thead>
        <tbody>
          <tr><td>(s)</td><td>solid</td></tr>
          <tr><td>(l)</td><td>liquid</td></tr>
          <tr><td>(g)</td><td>gas</td></tr>
          <tr><td>(aq)</td><td>aqueous (dissolved in water)</td></tr>
        </tbody>
      </table>

      <h3>Balancing an equation</h3>
      <ol>
        <li>Write the correct formulae for all reactants and products.</li>
        <li>Count atoms of each element on both sides.</li>
        <li>Add coefficients (numbers in front) to balance. <strong>Never change subscripts.</strong></li>
        <li>Check everything is balanced.</li>
      </ol>

      <EquationBalancer />

      <h3>Predicting products</h3>
      <ul>
        <li>Metal + oxygen → metal oxide</li>
        <li>Metal + acid → salt + hydrogen gas</li>
        <li>Acid + base → salt + water</li>
        <li>Acid + carbonate → salt + water + carbon dioxide</li>
        <li>Metal + water → metal hydroxide + hydrogen gas</li>
      </ul>

      <Quiz sectionId="6.2.2" questions={questions} setScores={setScores} scores={scores} />
      <SectionFooter sectionId="6.2.2" done={done} toggle={toggle} nav={nav} />
    </>
  );
}

function Section_6_2_3({ nav, done, toggle, scores, setScores }) {
  const questions = [
    { q: "What happens to atoms during a chemical reaction?", options: ["Some are destroyed", "They are rearranged into new combinations", "Atoms split into smaller pieces", "Atoms gain new protons"], correct: 1, explain: "Atoms are only rearranged — bonds break and new ones form." },
    { q: "Why is modelling reactions useful?", options: ["It changes the outcome", "It makes reactions faster", "It helps visualise atoms and why mass is conserved", "It removes the need to balance equations"], correct: 2, explain: "Models reveal what's happening at the atomic level." },
    { q: "In 2H₂ + O₂ → 2H₂O, how many oxygen atoms are on each side?", options: ["1", "2", "3", "4"], correct: 1, explain: "2 on the left (O₂) and 2 on the right (2 × one O in each H₂O)." },
  ];
  return (
    <>
      <SectionHead id="6.2.3" title="Modelling atoms in reactions" />
      <p>When a reaction occurs, bonds between atoms break and new bonds form. The atoms themselves are never destroyed — they're simply rearranged into new combinations.</p>

      <h3>Example: forming water</h3>
      <Eq block>2H₂ + O₂ → 2H₂O</Eq>
      <p>Before: 4 hydrogen atoms + 2 oxygen atoms. After: 4 hydrogen atoms + 2 oxygen atoms. Same atoms, new arrangement.</p>

      <svg viewBox="0 0 360 140" style={{ width: '100%', maxWidth: 500, display: 'block', margin: '16px auto', background: 'var(--paper)', border: '1px solid var(--rule)', borderRadius: 6 }}>
        {/* 2 H2 */}
        <g>
          <circle cx="30" cy="50" r="10" className="atom-H" strokeWidth="1.5" /><text x="30" y="50" className="atom-label" fill="var(--ink)">H</text>
          <circle cx="50" cy="50" r="10" className="atom-H" strokeWidth="1.5" /><text x="50" y="50" className="atom-label" fill="var(--ink)">H</text>
          <line x1="40" y1="50" x2="40" y2="50" stroke="var(--ink-mute)" />
          <circle cx="30" cy="85" r="10" className="atom-H" strokeWidth="1.5" /><text x="30" y="85" className="atom-label" fill="var(--ink)">H</text>
          <circle cx="50" cy="85" r="10" className="atom-H" strokeWidth="1.5" /><text x="50" y="85" className="atom-label" fill="var(--ink)">H</text>
        </g>
        <text x="75" y="72" fontSize="20" fill="var(--ink-mute)">+</text>
        {/* O2 */}
        <circle cx="110" cy="60" r="14" className="atom-O" strokeWidth="1.5" /><text x="110" y="60" className="atom-label">O</text>
        <circle cx="138" cy="60" r="14" className="atom-O" strokeWidth="1.5" /><text x="138" y="60" className="atom-label">O</text>
        <text x="170" y="72" fontSize="22" fill="var(--ink-mute)">→</text>
        {/* 2 H2O */}
        <g transform="translate(210, 40)">
          <circle cx="20" cy="20" r="14" className="atom-O" strokeWidth="1.5" /><text x="20" y="20" className="atom-label">O</text>
          <circle cx="5" cy="5" r="9" className="atom-H" strokeWidth="1.5" /><text x="5" y="5" className="atom-label" fill="var(--ink)">H</text>
          <circle cx="35" cy="5" r="9" className="atom-H" strokeWidth="1.5" /><text x="35" y="5" className="atom-label" fill="var(--ink)">H</text>
        </g>
        <g transform="translate(280, 40)">
          <circle cx="20" cy="20" r="14" className="atom-O" strokeWidth="1.5" /><text x="20" y="20" className="atom-label">O</text>
          <circle cx="5" cy="5" r="9" className="atom-H" strokeWidth="1.5" /><text x="5" y="5" className="atom-label" fill="var(--ink)">H</text>
          <circle cx="35" cy="5" r="9" className="atom-H" strokeWidth="1.5" /><text x="35" y="5" className="atom-label" fill="var(--ink)">H</text>
        </g>
      </svg>

      <Callout type="key" title="This is the microscopic proof of mass conservation">
        Every atom present before the reaction is present afterwards. Because atoms have mass, the total mass can't change.
      </Callout>

      <Quiz sectionId="6.2.3" questions={questions} setScores={setScores} scores={scores} />
      <SectionFooter sectionId="6.2.3" done={done} toggle={toggle} nav={nav} />
    </>
  );
}

function Section_6_2_4({ nav, done, toggle, scores, setScores }) {
  const questions = [
    { q: "A + B → AB is the general form of which reaction type?", options: ["Synthesis", "Decomposition", "Displacement", "Neutralisation"], correct: 0, explain: "Synthesis combines two or more reactants into one product." },
    { q: "What are the two products of every neutralisation reaction?", options: ["Salt and hydrogen", "Salt and water", "Water and oxygen", "Acid and base"], correct: 1, explain: "acid + base → salt + water." },
    { q: "In a displacement reaction, which element replaces the other?", options: ["The less reactive one", "The more reactive one", "The larger atom", "The metal"], correct: 1, explain: "A more reactive element displaces a less reactive one from a compound." },
  ];
  return (
    <>
      <SectionHead id="6.2.4" title="Synthesis, decomposition, displacement, neutralisation" />
      <p>Four of the most important reaction types you must be able to recognise:</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, margin: '16px 0' }}>
        <div className="fact-card" style={{ borderLeft: '3px solid var(--green)' }}>
          <div className="fact-label" style={{ color: 'var(--green)' }}>Synthesis</div>
          <div style={{ fontFamily: 'var(--font-mono)', margin: '4px 0' }}>A + B → AB</div>
          <div style={{ fontSize: '0.85rem', fontFamily: 'var(--font-sans)' }}>2Mg + O₂ → 2MgO. Often exothermic.</div>
        </div>
        <div className="fact-card" style={{ borderLeft: '3px solid var(--amber)' }}>
          <div className="fact-label" style={{ color: 'var(--amber)' }}>Decomposition</div>
          <div style={{ fontFamily: 'var(--font-mono)', margin: '4px 0' }}>AB → A + B</div>
          <div style={{ fontSize: '0.85rem', fontFamily: 'var(--font-sans)' }}>CaCO₃ → CaO + CO₂. Usually needs energy input.</div>
        </div>
        <div className="fact-card" style={{ borderLeft: '3px solid var(--blue)' }}>
          <div className="fact-label" style={{ color: 'var(--blue)' }}>Displacement</div>
          <div style={{ fontFamily: 'var(--font-mono)', margin: '4px 0' }}>A + BC → AC + B</div>
          <div style={{ fontSize: '0.85rem', fontFamily: 'var(--font-sans)' }}>Zn + CuSO₄ → ZnSO₄ + Cu. Often visible colour change.</div>
        </div>
        <div className="fact-card" style={{ borderLeft: '3px solid var(--violet)' }}>
          <div className="fact-label" style={{ color: 'var(--violet)' }}>Neutralisation</div>
          <div style={{ fontFamily: 'var(--font-mono)', margin: '4px 0' }}>acid + base → salt + water</div>
          <div style={{ fontSize: '0.85rem', fontFamily: 'var(--font-sans)' }}>HCl + NaOH → NaCl + H₂O. pH moves to ~7.</div>
        </div>
      </div>

      <ReactionClassifier />

      <Quiz sectionId="6.2.4" questions={questions} setScores={setScores} scores={scores} />
      <SectionFooter sectionId="6.2.4" done={done} toggle={toggle} nav={nav} />
    </>
  );
}

function Section_6_2_5({ nav, done, toggle, scores, setScores }) {
  const questions = [
    { q: "What does pH measure?", options: ["Temperature", "Acidity (H⁺ concentration)", "Mass of a substance", "Reaction rate"], correct: 1, explain: "pH is based on the concentration of hydrogen ions." },
    { q: "What is the pH of pure water?", options: ["0", "7", "14", "It varies widely"], correct: 1, explain: "Pure water is neutral at pH 7." },
    { q: "A solution of pH 3 is how much more acidic than pH 5?", options: ["2× more acidic", "10× more acidic", "100× more acidic", "1000× more acidic"], correct: 2, explain: "Each step is 10×, so pH 3 is 100× more acidic than pH 5." },
  ];
  return (
    <>
      <SectionHead id="6.2.5" title="pH and common substances" />
      <p><strong>pH</strong> measures how acidic or basic (alkaline) a solution is, based on the concentration of hydrogen ions (H⁺). The scale runs from 0 to 14:</p>
      <ul>
        <li>pH &lt; 7 → <strong>acidic</strong></li>
        <li>pH = 7 → <strong>neutral</strong> (pure water)</li>
        <li>pH &gt; 7 → <strong>basic / alkaline</strong></li>
      </ul>
      <Callout type="key" title="The scale is logarithmic">
        Each whole-number step represents a <strong>tenfold</strong> change in acidity. pH 3 is 10× more acidic than pH 4, and 100× more than pH 5.
      </Callout>

      <PHExplorer />

      <h3>Measuring pH</h3>
      <ul>
        <li><strong>Universal indicator</strong> — changes colour across the range, gives approximate pH.</li>
        <li><strong>pH paper</strong> — quick, approximate.</li>
        <li><strong>pH meter</strong> — electronic, precise numerical reading.</li>
      </ul>

      <Quiz sectionId="6.2.5" questions={questions} setScores={setScores} scores={scores} />
      <SectionFooter sectionId="6.2.5" done={done} toggle={toggle} nav={nav} />
    </>
  );
}

function Section_6_2_6({ nav, done, toggle, scores, setScores }) {
  const questions = [
    { q: "What is the expected pH at exact neutralisation of a strong acid with a strong base?", options: ["0", "3", "7", "10"], correct: 2, explain: "Neutralisation produces a neutral salt solution at pH 7." },
    { q: "Why does pH rise quickly near the equivalence point?", options: ["The base reacts much faster there", "Almost all acid has been consumed — any extra base raises pH sharply", "Water is created quickly", "A new reaction begins"], correct: 1, explain: "With barely any acid left, each drop of base has a big effect." },
  ];
  return (
    <>
      <SectionHead id="6.2.6" title="Tracking pH during neutralisation" />
      <p>When an acid is slowly neutralised by adding a base, the pH gradually rises. At the <strong>equivalence point</strong>, the pH changes rapidly, passing through 7. Beyond that, the solution becomes basic.</p>

      <h3>A titration curve</h3>
      <svg viewBox="0 0 320 180" style={{ width: '100%', maxWidth: 500, border: '1px solid var(--rule)', background: 'var(--paper)', borderRadius: 6, display: 'block', margin: '12px 0' }}>
        <line x1="30" y1="150" x2="300" y2="150" stroke="var(--ink-faint)" />
        <line x1="30" y1="10" x2="30" y2="150" stroke="var(--ink-faint)" />
        {[0,2,4,6,8,10,12,14].map(p => {
          const y = 150 - (p / 14) * 140;
          return <line key={p} x1="30" y1={y} x2="300" y2={y} stroke="var(--rule)" strokeDasharray="1,3" />;
        })}
        {/* titration curve */}
        <path d="M 30 145 Q 100 140 130 130 Q 160 115 165 70 Q 170 25 200 20 Q 270 15 300 15"
              fill="none" stroke="var(--blue)" strokeWidth="2.5" />
        <circle cx="165" cy="70" r="4" fill="var(--red)" />
        <text x="175" y="75" fontSize="10" fill="var(--red)" fontFamily="var(--font-sans)">equivalence (pH 7)</text>
        <text x="10" y="15" fontSize="9" fill="var(--ink-mute)">pH 14</text>
        <text x="20" y="153" fontSize="9" fill="var(--ink-mute)">0</text>
        <text x="140" y="170" fontSize="10" fill="var(--ink-mute)" fontFamily="var(--font-sans)">Volume of base added →</text>
      </svg>

      <h3>Indicators and their colours</h3>
      <table className="notebook">
        <thead><tr><th>Indicator</th><th>In acid</th><th>In base</th></tr></thead>
        <tbody>
          <tr><td>Universal indicator</td><td>Red → yellow</td><td>Blue → purple</td></tr>
          <tr><td>Phenolphthalein</td><td>Colourless</td><td>Pink</td></tr>
          <tr><td>Litmus</td><td>Red</td><td>Blue</td></tr>
          <tr><td>Bromothymol blue</td><td>Yellow</td><td>Blue</td></tr>
        </tbody>
      </table>

      <h3>Applications</h3>
      <ul>
        <li>Antacids neutralising stomach acid</li>
        <li>Treating acidic soils with lime (Ca(OH)₂)</li>
        <li>Treating industrial wastewater before release</li>
        <li>Laboratory titrations to measure unknown concentrations</li>
      </ul>

      <Quiz sectionId="6.2.6" questions={questions} setScores={setScores} scores={scores} />
      <SectionFooter sectionId="6.2.6" done={done} toggle={toggle} nav={nav} />
    </>
  );
}

Object.assign(window, { Section_6_2_1, Section_6_2_2, Section_6_2_3, Section_6_2_4, Section_6_2_5, Section_6_2_6 });
