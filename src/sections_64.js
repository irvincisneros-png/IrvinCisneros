/* global React, SectionHead, Callout, SectionFooter, Eq, FactCard, Quiz, HalfLifeViz, DecayBuilder, FissionFusionDiagram */

function Section_6_4_1({ nav, done, toggle, scores, setScores }) {
  const questions = [
    { q: "About how long ago did the Big Bang occur?", options: ["4.5 billion years", "13.8 billion years", "100 million years", "380,000 years"], correct: 1, explain: "Current estimate is ~13.8 billion years." },
    { q: "Which TWO elements were produced in the largest amounts during Big Bang nucleosynthesis?", options: ["Carbon and oxygen", "Hydrogen and helium", "Iron and nickel", "Lithium and beryllium"], correct: 1, explain: "~75% hydrogen, ~25% helium with trace lithium/beryllium." },
    { q: "Where are elements heavier than lithium formed?", options: ["In the Big Bang", "Inside stars and supernovae", "In Earth's core", "In nuclear reactors on Earth"], correct: 1, explain: "Stellar nucleosynthesis — and supernovae for elements heavier than iron." },
  ];
  return (
    <>
      <SectionHead id="6.4.1" title="Formation of the first elements" />
      <p>The <strong>Big Bang theory</strong> is the leading scientific explanation for how the universe began — around 13.8 billion years ago, all matter and energy was in an extremely hot, dense point that rapidly expanded.</p>

      <h3>Timeline</h3>
      <table className="notebook">
        <thead><tr><th>Time after Big Bang</th><th>Event</th></tr></thead>
        <tbody>
          <tr><td>&lt; 1 second</td><td>Quarks combine to form protons and neutrons.</td></tr>
          <tr><td>3–20 minutes</td><td><strong>Big Bang nucleosynthesis</strong> — first nuclei form. ~75% H, ~25% He, traces of Li & Be.</td></tr>
          <tr><td>~380,000 years</td><td>Universe cools enough for electrons to bind to nuclei. Neutral atoms form.</td></tr>
          <tr><td>~150 million years</td><td>First stars ignite. Stellar nucleosynthesis begins making heavier elements.</td></tr>
          <tr><td>Ongoing</td><td>Supernovae forge elements heavier than iron.</td></tr>
        </tbody>
      </table>

      <Callout type="key" title="We are made of stardust">
        The carbon, oxygen, iron and calcium in your body were all forged inside stars that died long before the Sun and Earth formed.
      </Callout>

      <Quiz sectionId="6.4.1" questions={questions} setScores={setScores} scores={scores} />
      <SectionFooter sectionId="6.4.1" done={done} toggle={toggle} nav={nav} />
    </>
  );
}

function Section_6_4_2({ nav, done, toggle, scores, setScores }) {
  const questions = [
    { q: "What force holds protons and neutrons together in the nucleus?", options: ["Gravity", "Electrostatic force", "Strong nuclear force", "Magnetic force"], correct: 2, explain: "The strong nuclear force overcomes proton-proton repulsion." },
    { q: "Why are all elements with more than 83 protons radioactive?", options: ["They have too few electrons", "The strong force can't hold such a large nucleus together stably", "They are too small", "They are missing neutrons"], correct: 1, explain: "Too many protons mean repulsion outweighs the strong force at those sizes." },
    { q: "Which is NOT a type of radiation from unstable nuclei?", options: ["Alpha", "Beta", "Gamma", "Delta"], correct: 3, explain: "The three are alpha, beta and gamma." },
  ];
  return (
    <>
      <SectionHead id="6.4.2" title="Conditions for nuclear instability" />
      <p>An atom's nucleus is held together by the <strong>strong nuclear force</strong>, while protons repel each other electrically. A nucleus is stable when these forces balance.</p>

      <h3>Conditions that cause instability</h3>
      <ul>
        <li>Too many neutrons vs protons</li>
        <li>Too few neutrons vs protons</li>
        <li>Too many total nucleons — every element with more than 83 protons has unstable isotopes</li>
        <li>The proton-to-neutron ratio falls outside the 'band of stability'</li>
      </ul>

      <h3>Radioactive decay</h3>
      <p>Unstable nuclei decay to become more stable, emitting radiation:</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
        <div className="fact-card"><div className="fact-label">Alpha (α)</div><div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.88rem' }}>A helium nucleus: 2 protons + 2 neutrons.</div></div>
        <div className="fact-card"><div className="fact-label">Beta (β)</div><div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.88rem' }}>A high-energy electron ejected from the nucleus.</div></div>
        <div className="fact-card"><div className="fact-label">Gamma (γ)</div><div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.88rem' }}>High-energy electromagnetic radiation.</div></div>
      </div>

      <h3>Common radioisotopes</h3>
      <table className="notebook">
        <thead><tr><th>Isotope</th><th>Use</th></tr></thead>
        <tbody>
          <tr><td>Carbon-14</td><td>Dating ancient artefacts</td></tr>
          <tr><td>Uranium-235</td><td>Nuclear power</td></tr>
          <tr><td>Iodine-131</td><td>Medical treatments</td></tr>
          <tr><td>Cobalt-60</td><td>Radiotherapy</td></tr>
        </tbody>
      </table>

      <Quiz sectionId="6.4.2" questions={questions} setScores={setScores} scores={scores} />
      <SectionFooter sectionId="6.4.2" done={done} toggle={toggle} nav={nav} />
    </>
  );
}

function Section_6_4_3({ nav, done, toggle, scores, setScores }) {
  const questions = [
    { q: "By how much does the mass number change during alpha decay?", options: ["Decreases by 2", "Decreases by 4", "Stays the same", "Increases by 4"], correct: 1, explain: "Alpha decay ejects a helium nucleus: mass −4, atomic number −2." },
    { q: "Beta decay: what happens to the atomic number?", options: ["Decreases by 1", "Stays the same", "Increases by 1", "Decreases by 2"], correct: 2, explain: "A neutron → proton + electron; the nucleus gains one proton." },
    { q: "Does gamma emission alone change the atomic number?", options: ["Yes, by 1", "Yes, by 2", "No — only energy is released", "Yes, by 4"], correct: 2, explain: "Gamma is electromagnetic radiation; no protons/neutrons move." },
  ];
  return (
    <>
      <SectionHead id="6.4.3" title="Alpha and beta nuclear reactions" />
      <p>In a nuclear equation, the top number is the <strong>mass number</strong> (protons + neutrons) and the bottom is the <strong>atomic number</strong> (protons). Both must balance on each side of the arrow.</p>

      <h3>Alpha decay</h3>
      <p>A helium nucleus is ejected. Mass number −4, atomic number −2.</p>
      <Eq block>²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He</Eq>

      <h3>Beta decay</h3>
      <p>A neutron converts into a proton and an electron; the electron is ejected. Mass number unchanged, atomic number +1.</p>
      <Eq block>¹⁴₆C → ¹⁴₇N + ⁻¹₀e</Eq>

      <DecayBuilder />

      <Quiz sectionId="6.4.3" questions={questions} setScores={setScores} scores={scores} />
      <SectionFooter sectionId="6.4.3" done={done} toggle={toggle} nav={nav} />
    </>
  );
}

function Section_6_4_4({ nav, done, toggle, scores, setScores }) {
  const questions = [
    { q: "What is half-life?", options: ["Half the age of a sample", "The time for half the atoms in a sample to decay", "Half the total radioactivity", "The time a radioactive source is useful"], correct: 1, explain: "Half-life is the time for half of the radioactive atoms to decay." },
    { q: "A sample has 1000 radioactive atoms and half-life 10 y. How many remain after 30 years?", options: ["500", "250", "125", "0"], correct: 2, explain: "After 3 half-lives: 1000 → 500 → 250 → 125." },
    { q: "Why is carbon-14 good for dating ancient wood but NOT rocks?", options: ["Its half-life (5,730 y) is too short for rock-age timescales", "It doesn't exist in rocks", "Rocks don't contain any carbon", "It reacts too fast in rocks"], correct: 0, explain: "After ~50,000 years, almost no C-14 is left to measure." },
  ];
  return (
    <>
      <SectionHead id="6.4.4" title="Half-life" />
      <p>The <strong>half-life</strong> of a radioactive isotope is the time for half of the atoms in a sample to undergo radioactive decay. Each isotope has its own characteristic half-life — from fractions of a second to billions of years.</p>

      <HalfLifeViz />

      <h3>Example half-lives</h3>
      <table className="notebook">
        <thead><tr><th>Isotope</th><th>Half-life</th><th>Use</th></tr></thead>
        <tbody>
          <tr><td>Polonium-214</td><td>0.000164 s</td><td>Research</td></tr>
          <tr><td>Iodine-131</td><td>8 days</td><td>Medical treatments</td></tr>
          <tr><td>Cobalt-60</td><td>5.27 years</td><td>Radiotherapy</td></tr>
          <tr><td>Carbon-14</td><td>5,730 years</td><td>Dating artefacts</td></tr>
          <tr><td>Uranium-235</td><td>704 million years</td><td>Nuclear power</td></tr>
          <tr><td>Uranium-238</td><td>4.5 billion years</td><td>Dating rocks</td></tr>
        </tbody>
      </table>

      <Callout type="key" title="The decay curve never quite reaches zero">
        Each half-life cuts the remaining amount in half, so the amount gets very small but, in theory, never vanishes entirely.
      </Callout>

      <Quiz sectionId="6.4.4" questions={questions} setScores={setScores} scores={scores} />
      <SectionFooter sectionId="6.4.4" done={done} toggle={toggle} nav={nav} />
    </>
  );
}

function Section_6_4_5({ nav, done, toggle, scores, setScores }) {
  const questions = [
    { q: "Which radioisotope is most commonly used in medical imaging?", options: ["Cobalt-60", "Technetium-99m", "Carbon-14", "Uranium-235"], correct: 1, explain: "Tc-99m is the workhorse of diagnostic nuclear medicine." },
    { q: "Why are short half-lives preferred for diagnostic medical isotopes?", options: ["They are cheaper", "Radiation doesn't linger in the body", "They glow brighter", "Easier to transport"], correct: 1, explain: "Short half-life means the activity drops off quickly after the scan." },
    { q: "What is americium-241 used for in homes?", options: ["X-ray machines", "Smoke detectors", "Microwaves", "Wi-fi routers"], correct: 1, explain: "Am-241 alpha radiation ionises air, allowing smoke to be detected." },
  ];
  return (
    <>
      <SectionHead id="6.4.5" title="Radioisotopes in society" />
      <p>Radioisotopes have many important uses — but every application requires careful management of risks.</p>

      <h3>Medicine</h3>
      <ul>
        <li><strong>Diagnosis:</strong> Technetium-99m for imaging of cancers, heart disease, bone disorders.</li>
        <li><strong>Treatment:</strong> Cobalt-60 and iodine-131 in radiotherapy to kill cancer cells.</li>
        <li><strong>Sterilisation:</strong> Gamma radiation sterilises medical equipment without heat.</li>
      </ul>

      <h3>Industry</h3>
      <ul>
        <li>Thickness gauges — beta/gamma sources measure paper, plastic or metal sheets.</li>
        <li>Non-destructive testing — inspect welds, pipes and castings for internal defects.</li>
        <li>Food preservation — irradiation kills bacteria, insects and parasites.</li>
        <li>Smoke detectors — americium-241.</li>
      </ul>

      <h3>Environmental monitoring</h3>
      <ul>
        <li>Tracers to follow water flow, pollution or leaks in underground pipes</li>
        <li>Measuring erosion rates and sediment movement</li>
        <li>Monitoring greenhouse gas sources</li>
      </ul>

      <Callout type="warn" title="The trade-off">
        Radiation damages cells. Benefits must be weighed against risks via strict regulation, training, monitoring, and safe disposal.
      </Callout>

      <Quiz sectionId="6.4.5" questions={questions} setScores={setScores} scores={scores} />
      <SectionFooter sectionId="6.4.5" done={done} toggle={toggle} nav={nav} />
    </>
  );
}

function Section_6_4_6({ nav, done, toggle, scores, setScores }) {
  const questions = [
    { q: "What is nuclear fission?", options: ["Joining two small nuclei", "Splitting a large unstable nucleus", "Ejecting an electron", "Emitting gamma radiation"], correct: 1, explain: "Fission = splitting. U-235 is a common fuel." },
    { q: "Where does nuclear fusion occur naturally?", options: ["Nuclear power stations", "Smoke detectors", "Stars like the Sun", "Uranium mines"], correct: 2, explain: "Stars fuse hydrogen into helium in their cores." },
    { q: "Why is fusion not yet used for commercial electricity?", options: ["It produces too much waste", "Extreme temperatures and pressures are needed, and they're hard to sustain", "It's illegal", "There is no fuel for it"], correct: 1, explain: "Sustained fusion requires millions of degrees — still a major engineering challenge." },
  ];
  return (
    <>
      <SectionHead id="6.4.6" title="Fission and fusion" />

      <h3>Nuclear fission</h3>
      <p>Splitting a large, unstable nucleus into two smaller nuclei. Releases huge energy and extra neutrons.</p>
      <Eq block>¹n + ²³⁵₉₂U → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3¹n + energy</Eq>

      <h3>Nuclear fusion</h3>
      <p>Joining two small nuclei into a larger one. Requires extreme temperatures and pressures.</p>
      <Eq block>²₁H + ³₁H → ⁴₂He + ¹n + energy</Eq>

      <FissionFusionDiagram />

      <h3>Side-by-side</h3>
      <table className="notebook">
        <thead><tr><th>Feature</th><th>Fission</th><th>Fusion</th></tr></thead>
        <tbody>
          <tr><td>Process</td><td>Split a large nucleus</td><td>Join two small nuclei</td></tr>
          <tr><td>Fuel</td><td>U-235, Pu-239</td><td>Deuterium, tritium</td></tr>
          <tr><td>Conditions</td><td>Neutron trigger, room temp</td><td>Millions of °C & huge pressure</td></tr>
          <tr><td>Waste</td><td>Long-lived radioactive</td><td>Very little long-lived</td></tr>
          <tr><td>In use?</td><td>Yes, power stations</td><td>Research & weapons only</td></tr>
        </tbody>
      </table>

      <Quiz sectionId="6.4.6" questions={questions} setScores={setScores} scores={scores} />
      <SectionFooter sectionId="6.4.6" done={done} toggle={toggle} nav={nav} />
    </>
  );
}

function Section_6_4_7({ nav, done, toggle, scores, setScores }) {
  const questions = [
    { q: "Why are nuclear power stations considered low-emission during operation?", options: ["They use no fuel", "They emit almost no greenhouse gases while generating electricity", "They release no radiation", "They only operate during daylight"], correct: 1, explain: "Fission produces heat without burning — no CO₂ at the point of generation." },
    { q: "High-level nuclear waste remains hazardous for…", options: ["A few years", "A few decades", "Tens of thousands of years", "Milliseconds"], correct: 2, explain: "Spent fuel must be shielded and stored for very long time-scales." },
    { q: "What is decommissioning?", options: ["Starting a power station", "Importing uranium", "Safely shutting down and dismantling an old plant", "Switching to a new fuel"], correct: 2, explain: "Decommissioning is the expensive, decades-long end-of-life process." },
  ];
  return (
    <>
      <SectionHead id="6.4.7" title="Environmental impact of nuclear reactions" />

      <h3>1. Mining and processing uranium</h3>
      <p>Open-pit or underground mining causes habitat destruction, dust, and can contaminate groundwater with radioactive material. Uranium must be milled and enriched — both energy-hungry steps.</p>

      <h3>2. Construction</h3>
      <p>Large amounts of concrete and steel, producing CO₂. But once operating, nuclear releases almost no greenhouse gases.</p>

      <h3>3. Operation</h3>
      <p>Very low GHG emissions. Uses large volumes of water for cooling (may warm local rivers). Small but real risk of accidents (e.g. <strong>Chernobyl 1986</strong>, <strong>Fukushima 2011</strong>).</p>

      <h3>4. Nuclear waste</h3>
      <table className="notebook">
        <thead><tr><th>Level</th><th>Example</th><th>Concern</th></tr></thead>
        <tbody>
          <tr><td>Low</td><td>Protective clothing, tools</td><td>Decays within decades</td></tr>
          <tr><td>Intermediate</td><td>Reactor parts</td><td>Shielding for centuries</td></tr>
          <tr><td>High</td><td>Spent fuel rods</td><td>Tens of thousands of years</td></tr>
        </tbody>
      </table>

      <h3>5. Decommissioning</h3>
      <p>After ~40–60 years of service, a plant must be safely dismantled. This is expensive and can take decades.</p>

      <Callout type="warn" title="Balancing benefits and impacts">
        Very low carbon at the point of generation, but long-term waste, accident risk and mining impacts must be managed through strict regulation and careful site selection.
      </Callout>

      <Quiz sectionId="6.4.7" questions={questions} setScores={setScores} scores={scores} />
      <SectionFooter sectionId="6.4.7" done={done} toggle={toggle} nav={nav} />
    </>
  );
}

Object.assign(window, { Section_6_4_1, Section_6_4_2, Section_6_4_3, Section_6_4_4, Section_6_4_5, Section_6_4_6, Section_6_4_7 });
