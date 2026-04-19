/* global React */
const { useState, useEffect, useRef, useCallback, useMemo } = React;

// Progress hook — backed by localStorage
function useProgress() {
  const [done, setDone] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cr-progress') || '{}');
    } catch (e) { return {}; }
  });
  const toggle = useCallback((id) => {
    setDone(prev => {
      const next = { ...prev, [id]: !prev[id] };
      localStorage.setItem('cr-progress', JSON.stringify(next));
      return next;
    });
  }, []);
  const mark = useCallback((id, val = true) => {
    setDone(prev => {
      if (!!prev[id] === !!val) return prev;
      const next = { ...prev, [id]: val };
      localStorage.setItem('cr-progress', JSON.stringify(next));
      return next;
    });
  }, []);
  return { done, toggle, mark };
}

// Quiz score persistence
function useQuizScores() {
  const [scores, setScores] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cr-quiz') || '{}'); }
    catch (e) { return {}; }
  });
  const setScore = useCallback((sectionId, score) => {
    setScores(prev => {
      const next = { ...prev, [sectionId]: score };
      localStorage.setItem('cr-quiz', JSON.stringify(next));
      return next;
    });
  }, []);
  return [scores, setScore];
}

// Hash router
function useRoute() {
  const [route, setRoute] = useState(() => window.location.hash.slice(1) || 'home');
  useEffect(() => {
    const handler = () => setRoute(window.location.hash.slice(1) || 'home');
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);
  const nav = useCallback((id) => { window.location.hash = id; window.scrollTo(0, 0); }, []);
  return [route, nav];
}

// Sidebar
function Sidebar({ route, nav, done }) {
  const total = FLAT_SECTIONS.length;
  const completed = FLAT_SECTIONS.filter(s => done[s.id]).length;
  const pct = total ? Math.round((completed / total) * 100) : 0;

  return (
    <aside className="sidebar">
      <div onClick={() => nav('home')} style={{ cursor: 'pointer' }}>
        <div className="sidebar-title">Chemical Reactions</div>
        <div className="sidebar-subtitle">NSW Year 10 Science</div>
      </div>

      <div className="progress-bar"><div className="progress-fill" style={{ width: pct + '%' }} /></div>
      <div className="progress-label">{completed} of {total} sections complete · {pct}%</div>

      <div className="nav-section">
        <div className={"nav-sub" + (route === 'home' ? ' active' : '')}
             onClick={() => nav('home')}>
          <span className="nav-sub-num">▸</span>Home
        </div>
        <div className={"nav-sub" + (route === 'glossary' ? ' active' : '')}
             onClick={() => nav('glossary')}>
          <span className="nav-sub-num">▸</span>Glossary & Flashcards
        </div>
      </div>

      {COURSE.chapters.map(ch => (
        <div className="nav-section" key={ch.id}>
          <div className="nav-chapter" onClick={() => nav(ch.id)} style={{ '--c': ch.hue }}>
            <span className="nav-chapter-num" style={{ color: ch.hue }}>{ch.num}</span>
            <span>{ch.title}</span>
          </div>
          {ch.sections.map(s => (
            <div key={s.id}
                 className={"nav-sub" + (route === s.id ? ' active' : '')}
                 onClick={() => nav(s.id)}>
              <span className="nav-sub-num">{s.id}</span>
              <span>{s.title}</span>
              <span className={"check" + (done[s.id] ? ' done' : '')} />
            </div>
          ))}
        </div>
      ))}
    </aside>
  );
}

// Callout
function Callout({ type = 'note', title, children }) {
  return (
    <div className={`callout ${type}`}>
      {title && <h4>{title}</h4>}
      {children}
    </div>
  );
}

// Chapter header
function ChapterHeader({ chapter }) {
  return (
    <div className="chapter-header" style={{ '--chapter-hue': chapter.hue, borderTopColor: chapter.hue }}>
      <div className="chapter-eyebrow" style={{ color: chapter.hue }}>Chapter {chapter.num}</div>
      <h1 className="chapter-title">{chapter.title}</h1>
      <p className="chapter-intro">{chapter.blurb}</p>
    </div>
  );
}

// Section heading
function SectionHead({ id, title }) {
  return (
    <>
      <span className="section-num">§ {id}</span>
      <h2 className="section-title">{title}</h2>
    </>
  );
}

// Interactive wrapper
function Interactive({ title, badge = 'Interactive', children }) {
  return (
    <div className="interactive">
      <div className="interactive-head">
        <span className="interactive-title">{title}</span>
        <span className="interactive-badge">{badge}</span>
      </div>
      {children}
    </div>
  );
}

// Section footer — mark complete + prev/next
function SectionFooter({ sectionId, done, toggle, nav }) {
  const idx = FLAT_SECTIONS.findIndex(s => s.id === sectionId);
  const prev = FLAT_SECTIONS[idx - 1];
  const next = FLAT_SECTIONS[idx + 1];
  const complete = !!done[sectionId];
  return (
    <div className="section-footer">
      <div className={"mark-complete" + (complete ? ' done' : '')}
           onClick={() => toggle(sectionId)}>
        <span className="box" />
        <span>{complete ? 'Completed' : 'Mark as complete'}</span>
      </div>
      <div className="next-prev">
        {prev && <button className="btn ghost" onClick={() => nav(prev.id)}>← {prev.id}</button>}
        {next && <button className="btn primary" onClick={() => nav(next.id)}>{next.id} →</button>}
      </div>
    </div>
  );
}

// Equation display component, supports sub/sup
function Eq({ children, block }) {
  // Very simple parser: _2 = subscript 2, ^+ = superscript; you pass pre-baked strings mostly
  const Tag = block ? 'div' : 'span';
  return <Tag className={block ? 'eq-block' : 'eq'}>{children}</Tag>;
}

// Fact card
function FactCard({ label, value }) {
  return (
    <div className="fact-card">
      <div className="fact-label">{label}</div>
      <div className="fact-value">{value}</div>
    </div>
  );
}

// Tweaks panel
function TweaksPanel({ tweaks, setTweaks }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const listener = (e) => {
      if (e.data?.type === '__activate_edit_mode') setVisible(true);
      if (e.data?.type === '__deactivate_edit_mode') setVisible(false);
    };
    window.addEventListener('message', listener);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', listener);
  }, []);

  const update = (key, val) => {
    const next = { ...tweaks, [key]: val };
    setTweaks(next);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [key]: val } }, '*');
  };

  if (!visible) return null;

  return (
    <div className="tweaks-panel">
      <h4>Tweaks</h4>
      <div className="tweak-row">
        <span>Theme</span>
        <div className="seg">
          <button className={tweaks.theme === 'light' ? 'active' : ''} onClick={() => update('theme', 'light')}>Light</button>
          <button className={tweaks.theme === 'dark' ? 'active' : ''} onClick={() => update('theme', 'dark')}>Dark</button>
        </div>
      </div>
      <div className="tweak-row">
        <span>Body font</span>
        <div className="seg">
          <button className={tweaks.font === 'serif' ? 'active' : ''} onClick={() => update('font', 'serif')}>Serif</button>
          <button className={tweaks.font === 'sans' ? 'active' : ''} onClick={() => update('font', 'sans')}>Sans</button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  useProgress, useQuizScores, useRoute,
  Sidebar, Callout, ChapterHeader, SectionHead, Interactive, SectionFooter,
  Eq, FactCard, TweaksPanel,
});
