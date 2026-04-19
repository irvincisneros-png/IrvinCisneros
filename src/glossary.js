/* global React, SectionHead, GLOSSARY */

function Glossary({ nav }) {
  const [flipped, setFlipped] = React.useState({});
  const [query, setQuery] = React.useState('');
  const filtered = GLOSSARY.filter(g =>
    g.term.toLowerCase().includes(query.toLowerCase()) ||
    g.def.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <>
      <div className="chapter-header" style={{ borderTopColor: 'var(--ink)' }}>
        <div className="chapter-eyebrow" style={{ color: 'var(--ink-mute)' }}>Reference</div>
        <h1 className="chapter-title">Glossary & flashcards</h1>
        <p className="chapter-intro">Tap any card to reveal its definition. {GLOSSARY.length} key terms from across the unit.</p>
      </div>

      <div className="row" style={{ marginBottom: 20 }}>
        <input type="text" placeholder="Search terms…" value={query} onChange={e => setQuery(e.target.value)}
               style={{ flex: 1, padding: '8px 12px', fontSize: '0.95rem', fontFamily: 'var(--font-sans)' }} />
        <button className="btn" onClick={() => setFlipped({})}>Hide all answers</button>
        <button className="btn" onClick={() => setFlipped(Object.fromEntries(GLOSSARY.map((_,i) => [i, true])))}>Show all</button>
      </div>

      <div className="card-grid">
        {filtered.map((g, origIdx) => {
          const i = GLOSSARY.indexOf(g);
          return (
            <div key={i} className={"flash-card " + (flipped[i] ? 'flipped' : '')}
                 onClick={() => setFlipped(f => ({ ...f, [i]: !f[i] }))}>
              <div className="flash-inner">
                <div className="flash-face">
                  <div className="flash-term">{g.term}</div>
                  <div className="flash-hint">Tap to reveal</div>
                </div>
                <div className="flash-face back">
                  <div className="flash-def">{g.def}</div>
                  <div className="flash-hint" style={{ marginTop: 'auto' }}>{g.term}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 32 }}>
        <button className="btn ghost" onClick={() => nav('home')}>← Back to home</button>
      </div>
    </>
  );
}

Object.assign(window, { Glossary });
