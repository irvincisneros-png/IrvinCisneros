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
    { q: "Which type of reaction is best suited for demonstrating conservation of mass in an open container?", options: ["Combustion of paper", "A precipitation reaction with no gas", "Metal burning in air", "Any reaction producing CO₂"], correct: 1, explain: "Precipitation reactions don't release or absorb gas, so mass is easy to track." },
    { q: "Why is it important to seal the flask during this practical?", options: ["To make the reaction faster", "To keep the temperature constant", "To prevent gases entering or leaving, so all matter is weighed", "To stop the reaction"], correct: 2, explain: "Sealing prevents gas exchange, so nothing enters or escapes the system." },
    { q: "What precipitate forms in the lead(II) nitrate + potassium iodide reaction?", options: ["White potassium nitrate", "Yellow lead iodide", "Blue copper iodide", "Black lead oxide"], correct: 1, explain: "A bright yellow precipitate of PbI₂ forms." },
  ];
  return (
    <>
      <SectionHead id="6.1.2" title="Practical: demonstrate conservation of mass" />
      <p>To demonstrate the law, measure the mass of reactants <em>before</em> a reaction and compare with the mass of products <em>after</em>. If done carefully, the total mass should stay the same within experimental error.</p>

      <Callout type="exp" title="Aim">
        To demonstrate the law of conservation of mass by measuring the mass of reactants and products in a sealed chemical reaction.
      </Callout>

      <h3>Materials</h3>
      <ul>
        <li>Conical flask with stopper</li>
        <li>Small test tube</li>
        <li>Lead(II) nitrate solution</li>
        <li>Potassium iodide solution</li>
        <li>Electronic balance</li>
        <li>Safety goggles and gloves</li>
      </ul>

      <h3>Procedure</h3>
      <ol>
        <li>Put on safety goggles and gloves.</li>
        <li>Pour ~10 mL of lead(II) nitrate into the conical flask.</li>
        <li>Pour ~5 mL of potassium iodide into the small test tube.</li>
        <li>Lower the test tube into the flask without mixing the liquids.</li>
        <li>Seal the flask with the stopper.</li>
        <li>Weigh the whole apparatus. Record the mass.</li>
        <li>Tilt the flask so the solutions mix — a yellow precipitate forms.</li>
        <li>Re-weigh and record.</li>
        <li>Compare before and after.</li>
      </ol>

      <Eq block>Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s) + 2KNO₃(aq)</Eq>

      <Callout type="warn" title="Safety">
        Lead compounds are toxic. Wear gloves, handle with care, and dispose of waste in a labelled heavy-metals container — never down the sink.
      </Callout>

      <h3>Results table</h3>
      <table className="notebook">
        <thead><tr><th>Measurement</th><th>Mass</th></tr></thead>
        <tbody>
          <tr><td>Mass before reaction</td><td>_________ g</td></tr>
          <tr><td>Mass after reaction</td><td>_________ g</td></tr>
          <tr><td>Difference</td><td>_________ g</td></tr>
        </tbody>
      </table>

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
