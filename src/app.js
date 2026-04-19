/* global React, ReactDOM, COURSE, FLAT_SECTIONS, useProgress, useQuizScores, useRoute,
   Sidebar, ChapterHeader, TweaksPanel, Glossary,
   Section_6_1_1, Section_6_1_2, Section_6_1_3,
   Section_6_2_1, Section_6_2_2, Section_6_2_3, Section_6_2_4, Section_6_2_5, Section_6_2_6,
   Section_6_3_1, Section_6_3_2,
   Section_6_4_1, Section_6_4_2, Section_6_4_3, Section_6_4_4, Section_6_4_5, Section_6_4_6, Section_6_4_7,
   Section_6_5_1 */

const SECTION_COMPONENTS = {
  "6.1.1": Section_6_1_1, "6.1.2": Section_6_1_2, "6.1.3": Section_6_1_3,
  "6.2.1": Section_6_2_1, "6.2.2": Section_6_2_2, "6.2.3": Section_6_2_3, "6.2.4": Section_6_2_4, "6.2.5": Section_6_2_5, "6.2.6": Section_6_2_6,
  "6.3.1": Section_6_3_1, "6.3.2": Section_6_3_2,
  "6.4.1": Section_6_4_1, "6.4.2": Section_6_4_2, "6.4.3": Section_6_4_3, "6.4.4": Section_6_4_4, "6.4.5": Section_6_4_5, "6.4.6": Section_6_4_6, "6.4.7": Section_6_4_7,
  "6.5.1": Section_6_5_1,
};

function Home({ nav, done }) {
  const total = FLAT_SECTIONS.length;
  const completed = FLAT_SECTIONS.filter(s => done[s.id]).length;
  return (
    <>
      <div className="home-hero">
        <div className="home-eyebrow">NSW Year 10 Science · Topic 6</div>
        <h1 className="home-title">Chemical Reactions</h1>
        <p className="home-lede">
          From why mass is never lost, to how stars forge the atoms in your body — an interactive walk through
          the chemistry and physics of reactions.
        </p>
      </div>

      <div className="row" style={{ marginBottom: 20 }}>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: 'var(--ink-mute)' }}>
          Your progress · <strong style={{ color: 'var(--ink)' }}>{completed} of {total}</strong> sections complete
        </div>
        <span className="spacer" />
        <button className="btn" onClick={() => nav('glossary')}>Glossary & flashcards →</button>
      </div>

      <h4 style={{ marginTop: 32 }}>Chapters</h4>
      <div className="chapter-grid">
        {COURSE.chapters.map(ch => {
          const chDone = ch.sections.filter(s => done[s.id]).length;
          return (
            <div key={ch.id} className="chapter-card" style={{ '--chapter-hue': ch.hue, borderTopColor: ch.hue }}
                 onClick={() => nav(ch.id)}>
              <div className="num" style={{ color: ch.hue }}>Chapter {ch.num}</div>
              <div className="title">{ch.title}</div>
              <div className="desc">{ch.blurb}</div>
              <div className="meta">
                <span>{ch.sections.length} sections</span>
                <span>{chDone}/{ch.sections.length} done</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="callout note" style={{ marginTop: 40 }}>
        <h4 style={{ marginTop: 0 }}>How to use this site</h4>
        <p style={{ margin: '6px 0' }}>Use the left sidebar to jump between sections. Every topic has explanations, at least one <strong>interactive</strong>, and a short <strong>quiz</strong>. Your progress is saved in this browser.</p>
        <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-mute)' }}>Tip: press <span className="kbd">Ctrl/Cmd + P</span> from any section to print a clean worksheet version.</p>
      </div>
    </>
  );
}

function ChapterOverview({ chapter, nav, done }) {
  return (
    <>
      <ChapterHeader chapter={chapter} />
      <h4>Sections in this chapter</h4>
      <div style={{ display: 'grid', gap: 10, marginTop: 12 }}>
        {chapter.sections.map(s => (
          <div key={s.id} className="chapter-card" style={{ '--chapter-hue': chapter.hue, borderTopColor: chapter.hue, padding: '14px 18px' }}
               onClick={() => nav(s.id)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="num" style={{ color: chapter.hue, fontSize: '0.78rem' }}>§ {s.id}</div>
                <div className="title" style={{ fontSize: '1.05rem', margin: '2px 0 0' }}>{s.title}</div>
              </div>
              <div style={{ color: done[s.id] ? 'var(--green)' : 'var(--ink-faint)', fontSize: '1.1rem' }}>
                {done[s.id] ? '✓' : '→'}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function App() {
  const [route, nav] = useRoute();
  const { done, toggle, mark } = useProgress();
  const [scores, setScores] = useQuizScores();

  // Tweaks
  const tweakDefaults = React.useMemo(() => {
    try {
      const raw = document.getElementById('tweak-defaults').textContent;
      const m = raw.match(/\/\*EDITMODE-BEGIN\*\/([\s\S]*?)\/\*EDITMODE-END\*\//);
      return m ? JSON.parse(m[1]) : { theme: 'light', font: 'serif' };
    } catch (e) { return { theme: 'light', font: 'serif' }; }
  }, []);
  const [tweaks, setTweaks] = React.useState(() => {
    try { return { ...tweakDefaults, ...JSON.parse(localStorage.getItem('cr-tweaks') || '{}') }; }
    catch (e) { return tweakDefaults; }
  });
  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', tweaks.theme);
    document.documentElement.setAttribute('data-font', tweaks.font);
    localStorage.setItem('cr-tweaks', JSON.stringify(tweaks));
  }, [tweaks]);

  // Render content
  let content;
  if (route === 'home') content = <Home nav={nav} done={done} />;
  else if (route === 'glossary') content = <Glossary nav={nav} />;
  else if (/^6\.\d+$/.test(route)) {
    const ch = COURSE.chapters.find(c => c.id === route);
    content = ch ? <ChapterOverview chapter={ch} nav={nav} done={done} /> : <Home nav={nav} done={done} />;
  } else if (SECTION_COMPONENTS[route]) {
    const chapter = COURSE.chapters.find(c => c.sections.some(s => s.id === route));
    const Comp = SECTION_COMPONENTS[route];
    content = (
      <>
        {chapter && <ChapterHeader chapter={chapter} />}
        <Comp nav={nav} done={done} toggle={toggle} scores={scores} setScores={setScores} />
      </>
    );
  } else {
    content = <Home nav={nav} done={done} />;
  }

  return (
    <div className="app">
      <Sidebar route={route} nav={nav} done={done} />
      <main className="content">{content}</main>
      <TweaksPanel tweaks={tweaks} setTweaks={setTweaks} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
