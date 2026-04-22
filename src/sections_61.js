/* global React, ChapterHeader, SectionHead, Callout, SectionFooter, Eq, FactCard, Quiz, MassBalance */

function Section_6_1_1({ nav, done, toggle, scores, setScores }) {
  const questions = [
    { q: "What does the law of conservation of mass state?", options: ["Mass is always lost in reactions", "Mass cannot be created or destroyed in a chemical reaction", "Mass changes depending on temperature", "Mass is only conserved in gases"], correct: 1, explain: "Total reactant mass equals total product mass — atoms are only rearranged." },
    { q: "Who first formulated the law of conservation of mass?", options: ["Dalton in 1800", "Lavoisier in 1789", "Einstein in 1905", "Newton in 1687"], correct: 1, explain: "Antoine Lavoisier, a French chemist, formulated it in 1789." },
    { q: "What happens to atoms during a chemical reaction?", options: ["Some are destroyed", "New atoms are created", "They are rearranged into new combinations", "They vanish as energy"], correct: 2, explain: "Atoms are merely rearranged — no atoms are created or destroyed." },
    { q: "Why might mass appear to decrease when wood burns in an open container?", options: ["Atoms are destroyed", "Gases (CO₂, H₂O vapour) escape into the air", "The wood shrinks", "Energy leaves as heat, lowering mass"], correct: 1, explain: "Gaseous products drift off and aren't weighed." },
  ];
  return (
    <>
      <SectionHead id="6.1.1" title="The law of conservation of mass" />
      <p>The <strong>law of conservation of mass</strong> states that mass cannot be created or destroyed in a chemical reaction. The total mass of the reactants must equal the total mass of the products.</p>
      <p>This was first formulated by the French chemist <strong>Antoine Lavoisier</strong> in 1789 and is one of the cornerstones of modern chemistry.</p>

      <div className="fact-grid">
        <FactCard label="Formulated" value="1789" />
        <FactCard label="By" value="Lavoisier" />
        <FactCard label="Holds for" value="All chem. rxns" />
      </div>

      <h3>Atoms are rearranged, not made or destroyed</h3>
      <p>During a chemical reaction, bonds between atoms break and new bonds form — but every atom that started is still there at the end.</p>
      <Eq block>2H₂ + O₂ → 2H₂O</Eq>
      <p>Four hydrogens and two oxygens on each side. The mass before equals the mass after.</p>

      <MassBalance />

      <Callout type="key" title="Why does it sometimes look like mass changed?">
        If a reaction happens in an open container and produces a gas, that gas escapes into the air and you can't weigh it. Likewise, a reaction that absorbs a gas (e.g. magnesium burning in air) appears to gain mass. Seal the container and the total stays the same.
      </Callout>

      <h3>Key points</h3>
      <ul>
        <li>Atoms are not created or destroyed in a chemical reaction.</li>
        <li>The same number of each type of atom is on both sides of a balanced equation.</li>
        <li>Total mass of reactants = total mass of products.</li>
        <li>Applies to combustion, neutralisation, decomposition — every chemical reaction.</li>
      </ul>

      <Quiz sectionId="6.1.1" questions={questions} setScores={setScores} scores={scores} />
      <SectionFooter sectionId="6.1.1" done={done} toggle={toggle} nav={nav} />
    </>
  );
}

function Section_6_1_2({ nav, done, toggle, scores, setScores }) {
  const questions = [
    { q: "In Case 1, why did the sealed flask's mass stay the same after mixing?", options: ["No reaction occurred", "The precipitate weighs the same as the reactants combined — every atom stayed inside", "Lead iodide is weightless", "The balance drifted"], correct: 1, explain: "The reaction happened inside a sealed container so no atoms could enter or leave. Mass before = mass after." },
    { q: "In Case 2 (open beaker), the mass decreased by 0.46 g. What escaped?", options: ["Water vapour", "Carbon dioxide gas", "Sodium ions", "Vinegar fumes only"], correct: 1, explain: "CO₂(g) is produced and escapes into the atmosphere, so the balance no longer sees its mass." },
    { q: "If Case 2 were repeated in a sealed bottle, what would you expect?", options: ["An even bigger mass loss", "Mass to stay the same within error", "Mass to increase", "The reaction would not occur"], correct: 1, explain: "Sealing traps the CO₂. Total mass is conserved because all atoms stay inside." },
    { q: "Which reaction from the cases is best for demonstrating conservation of mass in an open classroom?", options: ["Baking soda + vinegar in an open beaker", "Pb(NO₃)₂ + KI precipitation (no gas)", "Burning magnesium ribbon", "Combustion of ethanol"], correct: 1, explain: "Precipitation reactions don't release or absorb gas, so every product is captured in the flask." },
    { q: "What is the best conclusion from both cases taken together?", options: ["Mass is only conserved sometimes", "Mass is always conserved, but gases can hide this in open systems", "Precipitation reactions don't obey the law", "The balance was faulty in Case 2"], correct: 1, explain: "Mass is always conserved. In open systems, escaping gas can make it look like mass changed." },
    { q: "A student claims Case 2 disproves the law of conservation of mass. Are they correct?", options: ["Yes — mass clearly decreased", "No — the 'missing' mass left as gas; if we captured it, total mass would balance", "Yes, but only for acid–base reactions", "No — the reaction didn't finish"], correct: 1, explain: "The law still holds. The missing 0.46 g is the mass of CO₂ gas that escaped — it wasn't destroyed." },
  ];

  const case1Results = [
    { label: 'Before reaction', value: 164.82, color: 'var(--blue)' },
    { label: 'After reaction', value: 164.81, color: 'var(--green)' },
  ];
  const case2Results = [
    { label: 'Before reaction', value: 82.54, color: 'var(--blue)' },
    { label: 'After reaction', value: 82.08, color: 'var(--red)' },
  ];

  return (
    <>
      <SectionHead id="6.1.2" title="Practical: demonstrate conservation of mass" />
      <p>Below are two worked examples from a Year 10 lab. In each case, the apparatus was weighed before and after the reaction. Read the setup, study the data, then answer the comprehension questions.</p>

      <CaseStudy
        number="1"
        title="Sealed precipitation — lead(II) nitrate + potassium iodide"
        scenario={
          <>
            <p>A student added 10.0 mL of lead(II) nitrate solution to a conical flask, then carefully lowered a small test tube containing 5.0 mL of potassium iodide solution into the flask — without letting the liquids mix. The flask was sealed with a rubber stopper and weighed on an electronic balance.</p>
            <p>The student then tilted the flask to mix the two solutions and re-weighed.</p>
            <Eq block>Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s) + 2KNO₃(aq)</Eq>
          </>
        }
        observation={
          <p>On mixing, a <strong>bright yellow precipitate</strong> of lead(II) iodide formed immediately. The solution became cloudy, and after about 30 seconds the precipitate began to settle at the bottom of the flask. The stopper remained sealed throughout.</p>
        }
        data={
          <>
            <BarCompare items={case1Results} unit="g" />
            <table className="notebook" style={{ marginTop: 14 }}>
              <thead><tr><th>Measurement</th><th>Mass (g)</th></tr></thead>
              <tbody>
                <tr><td>Flask + stopper + both solutions (before)</td><td className="mono">164.82</td></tr>
                <tr><td>Flask + stopper + products (after)</td><td className="mono">164.81</td></tr>
                <tr><td><strong>Difference</strong></td><td className="mono">−0.01 g (≈ 0.006%)</td></tr>
              </tbody>
            </table>
          </>
        }
        analysis={
          <p>The mass change is <strong>0.01 g</strong>, well within the ±0.01 g precision of the balance. This supports the law of conservation of mass: every atom that entered the reaction is still inside the sealed flask, just rearranged into new products (PbI₂ precipitate + KNO₃ solution).</p>
        }
      />

      <CaseStudy
        number="2"
        title="Open combustion-style — baking soda + vinegar in an uncovered beaker"
        scenario={
          <>
            <p>The same student placed an <strong>open</strong> 100 mL beaker on the balance. They poured 30.0 mL of vinegar into it, then added 3.0 g of sodium bicarbonate (baking soda). The reaction produced vigorous fizzing. The student re-weighed the beaker once the fizzing had stopped.</p>
            <Eq block>NaHCO₃(s) + CH₃COOH(aq) → NaCH₃COO(aq) + H₂O(l) + CO₂(g)</Eq>
          </>
        }
        observation={
          <p>Immediate, vigorous fizzing as colourless <strong>carbon dioxide gas</strong> bubbled out of the beaker and into the air. The bubbling stopped after ~45 seconds. A clear, colourless solution was left behind.</p>
        }
        data={
          <>
            <BarCompare items={case2Results} unit="g" />
            <table className="notebook" style={{ marginTop: 14 }}>
              <thead><tr><th>Measurement</th><th>Mass (g)</th></tr></thead>
              <tbody>
                <tr><td>Beaker + vinegar + baking soda (before)</td><td className="mono">82.54</td></tr>
                <tr><td>Beaker + remaining solution (after)</td><td className="mono">82.08</td></tr>
                <tr><td><strong>Difference</strong></td><td className="mono" style={{ color: 'var(--red)' }}>−0.46 g</td></tr>
              </tbody>
            </table>
          </>
        }
        analysis={
          <p>The mass dropped by <strong>0.46 g</strong> — far larger than balance error. But mass is <em>still</em> conserved: the 0.46 g left as CO₂ gas escaping into the room. If the same reaction were run in a sealed bottle, the balance would read the same before and after because the CO₂ would be trapped inside.</p>
        }
      />

      <Callout type="key" title="Comparing the two cases">
        <ul style={{ margin: '6px 0 0' }}>
          <li><strong>Case 1</strong> used a closed system with no gaseous product → mass unchanged → the law is <em>visibly</em> obeyed.</li>
          <li><strong>Case 2</strong> used an open system that produces a gas → mass appeared to drop → the law is <em>still</em> obeyed, but some mass left as gas.</li>
          <li>To demonstrate conservation of mass <em>clearly</em>, either pick a reaction with no gas, or seal the container.</li>
        </ul>
      </Callout>

      <Quiz sectionId="6.1.2" questions={questions} setScores={setScores} scores={scores} />
      <SectionFooter sectionId="6.1.2" done={done} toggle={toggle} nav={nav} />
    </>
  );
}

function Section_6_1_3({ nav, done, toggle, scores, setScores }) {
  const questions = [
    { q: "What is a closed system?", options: ["A warm container", "A system where no matter can enter or leave", "A glass tube open to air", "A container full of liquid"], correct: 1, explain: "A closed system is sealed so matter cannot get in or out." },
    { q: "Why is mass conserved in a closed system?", options: ["Because the temperature doesn't change", "Because all atoms remain inside the system", "Because there are no chemical reactions", "Because gases don't exist inside"], correct: 1, explain: "Atoms can't escape, so total mass stays constant." },
    { q: "When magnesium burns in an open flame, the product appears heavier. Why?", options: ["Magnesium atoms gain weight", "Oxygen from air combines with the magnesium", "Heat adds mass", "Moisture absorbs into the ash"], correct: 1, explain: "Mg combines with O₂ from the air to make MgO — the oxygen's mass is added." },
  ];
  return (
    <>
      <SectionHead id="6.1.3" title="Mass conservation in closed systems" />
      <p>A <strong>closed system</strong> is an environment in which no matter can enter or leave. Any reaction inside must obey the law of conservation of mass because every reactant and product stays inside the boundary.</p>

      <h3>Open vs closed systems</h3>
      <table className="notebook">
        <thead><tr><th>Feature</th><th>Open system</th><th>Closed system</th></tr></thead>
        <tbody>
          <tr><td>Can matter enter/leave?</td><td>Yes</td><td>No</td></tr>
          <tr><td>Can gases escape?</td><td>Yes</td><td>No</td></tr>
          <tr><td>Apparent mass change?</td><td>May appear to change</td><td>Remains the same</td></tr>
          <tr><td>Example</td><td>Burning paper in air</td><td>Reaction in a sealed flask</td></tr>
        </tbody>
      </table>

      <h3>Closed-system examples</h3>
      <ul>
        <li>Baking soda + vinegar in a sealed bottle — CO₂ is trapped inside, mass unchanged.</li>
        <li>Iron rusting in a sealed bag — mass(iron) + mass(oxygen) = mass(rust).</li>
        <li>Combustion in a bomb calorimeter — used to measure energy changes without losing mass.</li>
      </ul>

      <Callout type="key" title="In open systems, mass is still conserved — you just can't see it all">
        When wood burns, CO₂ and water vapour drift away. The ash weighs less than the wood, but if you collected every gas molecule the total mass would balance.
      </Callout>

      <Quiz sectionId="6.1.3" questions={questions} setScores={setScores} scores={scores} />
      <SectionFooter sectionId="6.1.3" done={done} toggle={toggle} nav={nav} />
    </>
  );
}

Object.assign(window, { Section_6_1_1, Section_6_1_2, Section_6_1_3 });
