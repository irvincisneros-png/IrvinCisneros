/* global React, SectionHead, Callout, SectionFooter, Eq, FactCard, Quiz, RateSandbox */

function Section_6_3_1({ nav, done, toggle, scores, setScores }) {
  const questions = [
    { q: "According to collision theory, what THREE conditions are needed for a successful reaction?", options: ["Light, heat, pressure", "Particles collide, with enough energy, and correct orientation", "Catalyst, solvent, heat", "Mass, volume, time"], correct: 1, explain: "Collisions must have enough energy (activation energy) AND the right orientation." },
    { q: "How does increasing surface area affect reaction rate?", options: ["Decreases it", "No effect", "Increases it — more particles exposed to collisions", "Only matters for gases"], correct: 2, explain: "Powder reacts faster than a lump because more particles are exposed." },
    { q: "What does a catalyst do?", options: ["Gets used up during the reaction", "Slows the reaction down", "Lowers the activation energy, speeding the reaction up without being consumed", "Changes the product"], correct: 2, explain: "Catalysts lower activation energy so more collisions are successful." },
    { q: "A rule of thumb: a 10°C temperature rise typically does what to reaction rate?", options: ["Halves it", "Approximately doubles it", "Has no effect", "Increases it tenfold"], correct: 1, explain: "A 10°C rise roughly doubles the rate in many reactions." },
  ];
  return (
    <>
      <SectionHead id="6.3.1" title="Factors affecting reaction rate" />
      <p>The <strong>rate of a chemical reaction</strong> is how quickly reactants are turned into products. Some reactions are explosive; others take years.</p>

      <h3>Collision theory</h3>
      <p>For a reaction to happen, particles must:</p>
      <ol>
        <li>Collide with one another.</li>
        <li>Collide with enough energy (the <strong>activation energy</strong>).</li>
        <li>Collide with the correct orientation.</li>
      </ol>
      <p>Anything that increases the frequency or energy of successful collisions speeds the reaction up.</p>

      <RateSandbox />

      <h3>The four factors</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, margin: '16px 0' }}>
        <div className="fact-card"><div className="fact-label">1. Concentration</div><div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.88rem' }}>More particles per volume → more collisions per second.</div></div>
        <div className="fact-card"><div className="fact-label">2. Surface area</div><div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.88rem' }}>Powder exposes more particles than a lump.</div></div>
        <div className="fact-card"><div className="fact-label">3. Temperature</div><div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.88rem' }}>Faster particles collide more often and harder.</div></div>
        <div className="fact-card"><div className="fact-label">4. Catalyst</div><div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.88rem' }}>Lowers activation energy — more successful collisions.</div></div>
      </div>

      <h3>Measuring rate</h3>
      <ul>
        <li>Volume of gas produced over time</li>
        <li>Mass lost over time (if a gas escapes)</li>
        <li>Time for a precipitate to obscure a mark underneath</li>
        <li>Colour change with a colorimeter</li>
      </ul>

      <Quiz sectionId="6.3.1" questions={questions} setScores={setScores} scores={scores} />
      <SectionFooter sectionId="6.3.1" done={done} toggle={toggle} nav={nav} />
    </>
  );
}

function Section_6_3_2({ nav, done, toggle, scores, setScores }) {
  const questions = [
    { q: "Which variable is changed on purpose in an investigation?", options: ["Controlled variable", "Independent variable", "Dependent variable", "Random variable"], correct: 1, explain: "The independent variable is the one you deliberately change." },
    { q: "What is a good hypothesis format?", options: ["A question", "An 'if…then…' prediction", "A list of observations", "A brand-new theory"], correct: 1, explain: "'If [IV changes], then [DV will change]' makes a testable prediction." },
    { q: "Why should you repeat experiments?", options: ["It wastes time", "To check reliability and reduce random error", "To change the hypothesis", "Only if the first result is wrong"], correct: 1, explain: "Repeating helps distinguish a real effect from random variation." },
  ];
  return (
    <>
      <SectionHead id="6.3.2" title="Designing a scientific investigation" />
      <p>A good scientific investigation is based on a <strong>testable, measurable hypothesis</strong> predicting a cause-and-effect relationship. Control every variable except the one being tested.</p>

      <h3>Key elements</h3>
      <table className="notebook">
        <thead><tr><th>Element</th><th>What it is</th></tr></thead>
        <tbody>
          <tr><td>Aim</td><td>Clear statement of what you're testing.</td></tr>
          <tr><td>Hypothesis</td><td>Testable 'if…then…' prediction.</td></tr>
          <tr><td>Independent variable</td><td>The factor you deliberately change.</td></tr>
          <tr><td>Dependent variable</td><td>What you measure.</td></tr>
          <tr><td>Controlled variables</td><td>Everything else held constant.</td></tr>
          <tr><td>Method</td><td>Clear, repeatable steps.</td></tr>
          <tr><td>Results</td><td>Data in a table and a graph.</td></tr>
          <tr><td>Discussion</td><td>Explain results using scientific ideas.</td></tr>
          <tr><td>Conclusion</td><td>Was the hypothesis supported?</td></tr>
        </tbody>
      </table>

      <Callout type="exp" title="Example hypotheses">
        <ul style={{ margin: 0 }}>
          <li>"If the temperature of the acid is increased, then the rate of reaction between Mg and acid will increase."</li>
          <li>"If the concentration of the acid is doubled, then the time taken for the reaction to finish will be halved."</li>
          <li>"If the surface area of marble chips is increased, then the rate of CO₂ production will increase."</li>
        </ul>
      </Callout>

      <h3>Good graphs</h3>
      <ul>
        <li>Clear title</li>
        <li>Axes labelled with units (independent on x, dependent on y)</li>
        <li>Appropriate scale</li>
        <li>Accurately plotted points with a line of best fit</li>
      </ul>

      <Quiz sectionId="6.3.2" questions={questions} setScores={setScores} scores={scores} />
      <SectionFooter sectionId="6.3.2" done={done} toggle={toggle} nav={nav} />
    </>
  );
}

Object.assign(window, { Section_6_3_1, Section_6_3_2 });
