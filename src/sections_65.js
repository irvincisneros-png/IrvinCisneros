/* global React, SectionHead, Callout, SectionFooter, Eq, FactCard, Quiz */

function Section_6_5_1({ nav, done, toggle, scores, setScores }) {
  const [active, setActive] = React.useState(0);
  const cases = [
    {
      id: 'haber',
      name: 'The Haber Process',
      category: 'Chemical',
      product: 'Ammonia (NH₃) for fertilisers',
      eq: 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)',
      materials: 'Nitrogen (from air), hydrogen (from natural gas).',
      conditions: '200 atm, ~450°C, iron catalyst.',
      uses: 'Agricultural fertilisers, explosives, nylon — feeds roughly half the world\'s population.',
      impacts: 'Very energy-intensive; hydrogen is usually made from fossil fuels, producing CO₂. Runoff of nitrogen fertilisers causes waterway eutrophication.',
      benefits: 'Dramatically increases food production; supports global food security.',
    },
    {
      id: 'steel',
      name: 'Iron and steel production',
      category: 'Chemical',
      product: 'Iron and steel for construction, vehicles, tools',
      eq: 'Fe₂O₃(s) + 3CO(g) → 2Fe(l) + 3CO₂(g)',
      materials: 'Iron ore, coke (carbon), limestone.',
      conditions: 'Blast furnace at ~1500°C.',
      uses: 'Buildings, bridges, cars, appliances, rail.',
      impacts: 'Very high CO₂ emissions (one of the world\'s largest industrial emitters). Mining disrupts land.',
      benefits: 'Essential material for modern infrastructure and transport.',
    },
    {
      id: 'nuclear',
      name: 'Nuclear electricity (fission)',
      category: 'Nuclear',
      product: 'Electricity',
      eq: '¹n + ²³⁵₉₂U → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3¹n + energy',
      materials: 'Enriched uranium-235.',
      conditions: 'Controlled chain reaction in a reactor core.',
      uses: '~10% of world electricity. Low-carbon baseload power.',
      impacts: 'Long-lived radioactive waste; accident risk (Chernobyl, Fukushima); mining impacts.',
      benefits: 'Very low greenhouse gas emissions at the point of generation. High energy density.',
    },
    {
      id: 'tc99m',
      name: 'Medical radioisotopes',
      category: 'Nuclear',
      product: 'Technetium-99m for medical scans',
      eq: '⁹⁹Mo → ⁹⁹ᵐTc + ⁻¹₀e',
      materials: 'Molybdenum-99 produced in research reactors.',
      conditions: 'Short half-life (~6 h) — used rapidly after production.',
      uses: 'Millions of diagnostic imaging scans per year (cancer, heart, bone).',
      impacts: 'Small but real exposure to patients and staff; careful waste handling.',
      benefits: 'Saves lives through early diagnosis of serious disease.',
    },
  ];
  const c = cases[active];
  return (
    <>
      <SectionHead id="6.5.1" title="Industrial reactions case study" />
      <p>Chemical and nuclear reactions are used in industry to produce many everyday products — from fertilisers and steel, to medicines and electricity. Pick a case study below.</p>

      <div className="row" style={{ margin: '16px 0', gap: 6, flexWrap: 'wrap' }}>
        {cases.map((cc, i) => (
          <button key={cc.id} className={"btn small " + (i === active ? 'primary' : '')} onClick={() => setActive(i)}>
            {cc.name}
          </button>
        ))}
      </div>

      <div className="interactive">
        <div className="interactive-head">
          <span className="interactive-title">{c.name} · {c.category}</span>
          <span className="interactive-badge">Case study</span>
        </div>
        <h3 style={{ marginTop: 0 }}>{c.product}</h3>
        <div className="eq-block">{c.eq}</div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14, marginTop: 16 }}>
          <div>
            <h4>Raw materials</h4>
            <p style={{ fontSize: '0.92rem' }}>{c.materials}</p>
          </div>
          <div>
            <h4>Conditions</h4>
            <p style={{ fontSize: '0.92rem' }}>{c.conditions}</p>
          </div>
          <div>
            <h4>Industrial uses</h4>
            <p style={{ fontSize: '0.92rem' }}>{c.uses}</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 12 }}>
          <div className="callout exp" style={{ marginTop: 0 }}>
            <strong style={{ color: 'var(--green)' }}>Benefits</strong>
            <div style={{ fontSize: '0.9rem', marginTop: 4 }}>{c.benefits}</div>
          </div>
          <div className="callout warn" style={{ marginTop: 0 }}>
            <strong style={{ color: 'var(--red)' }}>Considerations</strong>
            <div style={{ fontSize: '0.9rem', marginTop: 4 }}>{c.impacts}</div>
          </div>
        </div>
      </div>

      <h3>Evaluate any industrial reaction on these factors</h3>
      <ul>
        <li>Raw materials used and their availability</li>
        <li>Energy required and where it comes from</li>
        <li>Conditions needed (temperature, pressure, catalysts)</li>
        <li>Products and by-products</li>
        <li>Economic cost and value of the final product</li>
        <li>Environmental impacts at every stage</li>
        <li>Social benefits and considerations</li>
      </ul>

      <SectionFooter sectionId="6.5.1" done={done} toggle={toggle} nav={nav} />
    </>
  );
}

Object.assign(window, { Section_6_5_1 });
