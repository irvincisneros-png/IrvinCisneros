/* global React */
// Navigation tree for the whole course
const COURSE = {
  title: "Chemical Reactions",
  subtitle: "NSW Year 10 Science",
  chapters: [
    {
      id: "6.1",
      num: "6.1",
      title: "Law of Conservation of Mass",
      hue: "var(--ch-61)",
      blurb: "Mass is never created or destroyed — atoms are simply rearranged.",
      sections: [
        { id: "6.1.1", title: "The law of conservation of mass", syllabus: "Explain the meaning of the law of conservation of mass" },
        { id: "6.1.2", title: "Practical: demonstrate conservation of mass", syllabus: "Conduct a practical investigation to demonstrate the law of conservation of mass in a chemical reaction" },
        { id: "6.1.3", title: "Mass conservation in closed systems", syllabus: "Investigate and explain how mass is conserved in closed systems" },
      ],
    },
    {
      id: "6.2",
      num: "6.2",
      title: "Chemical Reactions",
      hue: "var(--ch-62)",
      blurb: "Naming compounds, balancing equations, and classifying reactions.",
      sections: [
        { id: "6.2.1", title: "IUPAC naming & chemical formulae", syllabus: "Use IUPAC naming conventions to construct the chemical formula for common ionic and covalent compounds" },
        { id: "6.2.2", title: "Representing and balancing equations", syllabus: "Represent chemical reactions, by predicting products and writing word and balanced chemical equations with states, as they are encountered" },
        { id: "6.2.3", title: "Modelling atoms in reactions", syllabus: "Model simple chemical reactions to show that atoms are rearranged and mass is conserved during a reaction" },
        { id: "6.2.4", title: "Synthesis, decomposition, displacement, neutralisation", syllabus: "Determine the features of reactions by conducting synthesis, decomposition, displacement and neutralisation reactions" },
        { id: "6.2.5", title: "pH and common substances", syllabus: "Identify pH as the measure of acidity and compare the pH of a range of common substances to the pH of pure water" },
        { id: "6.2.6", title: "Tracking pH during neutralisation", syllabus: "Use pH indicators or meters to measure the pH change of neutralisation reactions" },
      ],
    },
    {
      id: "6.3",
      num: "6.3",
      title: "Rate of Chemical Reactions",
      hue: "var(--ch-63)",
      blurb: "Concentration, surface area, temperature and catalysts.",
      sections: [
        { id: "6.3.1", title: "Factors affecting reaction rate", syllabus: "Investigate and explain how concentration, surface area, temperature and catalysts affect the rate of reactions" },
        { id: "6.3.2", title: "Designing a scientific investigation", syllabus: "Conduct a practical investigation to test a measurable hypothesis, with a cause-and-effect relationship, that predicts changes to the rate of a chemical reaction, and graph data that communicate findings" },
      ],
    },
    {
      id: "6.4",
      num: "6.4",
      title: "Nuclear Reactions",
      hue: "var(--ch-64)",
      blurb: "From the Big Bang to half-lives and fission/fusion.",
      sections: [
        { id: "6.4.1", title: "Formation of the first elements", syllabus: "Outline how the first elements were formed after the Big Bang" },
        { id: "6.4.2", title: "Conditions for nuclear instability", syllabus: "Describe the conditions that cause a nucleus to be unstable" },
        { id: "6.4.3", title: "Alpha and beta nuclear reactions", syllabus: "Represent alpha and beta reactions as nuclear reactions" },
        { id: "6.4.4", title: "Half-life", syllabus: "Identify that the half-life of a radioactive isotope is the time taken for half of the atoms in a sample to undergo radioactive decay" },
        { id: "6.4.5", title: "Radioisotopes in society", syllabus: "Evaluate the societal benefits and considerations of using radioisotopes in medicine, industry and environmental monitoring" },
        { id: "6.4.6", title: "Fission and fusion", syllabus: "Describe nuclear fission and nuclear fusion" },
        { id: "6.4.7", title: "Environmental impact of nuclear reactions", syllabus: "Outline the impacts on the environment of nuclear reactions, including the raw materials used, the various stages of production and nuclear waste" },
      ],
    },
    {
      id: "6.5",
      num: "6.5",
      title: "Reactions in Context",
      hue: "var(--ch-65)",
      blurb: "Industrial applications of chemical and nuclear reactions.",
      sections: [
        { id: "6.5.1", title: "Industrial reactions case study", syllabus: "Investigate a chemical or nuclear reaction used in industry to produce an important product" },
      ],
    },
  ],
};

// flat list for next/prev
const FLAT_SECTIONS = (() => {
  const arr = [];
  COURSE.chapters.forEach(ch => {
    ch.sections.forEach(s => arr.push({ ...s, chapterId: ch.id, hue: ch.hue }));
  });
  return arr;
})();

// Glossary terms
const GLOSSARY = [
  { term: "Law of conservation of mass", def: "Mass cannot be created or destroyed in a chemical reaction. Total mass of reactants equals total mass of products." },
  { term: "Reactants", def: "The substances that take part in (react) at the start of a chemical reaction." },
  { term: "Products", def: "The new substances formed during a chemical reaction." },
  { term: "Closed system", def: "An environment in which no matter can enter or leave. All reactants and products remain inside." },
  { term: "Open system", def: "An environment where matter (usually gas) can enter or leave, so mass can appear to change." },
  { term: "IUPAC", def: "International Union of Pure and Applied Chemistry — sets the standard rules for naming chemicals." },
  { term: "Ionic compound", def: "A compound formed between a metal and a non-metal, held together by electrostatic attraction between oppositely charged ions." },
  { term: "Covalent compound", def: "A compound formed between two or more non-metals, held together by shared pairs of electrons." },
  { term: "Synthesis reaction", def: "Two or more reactants combine to form a single product. A + B → AB." },
  { term: "Decomposition reaction", def: "A single compound breaks down into two or more simpler substances. AB → A + B." },
  { term: "Displacement reaction", def: "A more reactive element takes the place of a less reactive one in a compound. A + BC → AC + B." },
  { term: "Neutralisation", def: "An acid reacts with a base to form a salt and water. acid + base → salt + water." },
  { term: "pH", def: "A measure of acidity based on hydrogen-ion concentration. Scale runs 0–14; 7 is neutral." },
  { term: "Titration curve", def: "A graph of pH versus volume of base added to an acid (or vice versa), showing a sharp change near the equivalence point." },
  { term: "Rate of reaction", def: "How quickly reactants are turned into products per unit time." },
  { term: "Collision theory", def: "Reactions happen when particles collide with enough energy (activation energy) and correct orientation." },
  { term: "Catalyst", def: "A substance that speeds up a reaction without being consumed, by lowering the activation energy." },
  { term: "Activation energy", def: "The minimum energy required for a collision between particles to result in a reaction." },
  { term: "Isotope", def: "Atoms of the same element (same protons) that have different numbers of neutrons." },
  { term: "Alpha particle (α)", def: "A helium nucleus — 2 protons + 2 neutrons — emitted during alpha decay." },
  { term: "Beta particle (β)", def: "A high-energy electron ejected when a neutron converts into a proton in the nucleus." },
  { term: "Gamma ray (γ)", def: "High-energy electromagnetic radiation, often emitted alongside alpha or beta decay." },
  { term: "Half-life", def: "The time taken for half of the radioactive atoms in a sample to decay." },
  { term: "Nuclear fission", def: "The splitting of a large, unstable nucleus into smaller nuclei, releasing energy." },
  { term: "Nuclear fusion", def: "The joining of two small nuclei into a larger one, releasing a very large amount of energy." },
  { term: "Big Bang nucleosynthesis", def: "The formation of the nuclei of the first elements (mostly H and He) within minutes of the Big Bang." },
  { term: "Radioisotope", def: "An isotope with an unstable nucleus that emits radiation as it decays." },
];

Object.assign(window, { COURSE, FLAT_SECTIONS, GLOSSARY });
