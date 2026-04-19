/* global React, useState */
// Quiz — multiple choice, with instant feedback

function Quiz({ sectionId, questions, setScores, scores }) {
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);

  const pick = (qi, oi) => {
    if (checked) return;
    setAnswers(a => ({ ...a, [qi]: oi }));
  };

  const check = () => {
    setChecked(true);
    const correct = questions.filter((q, i) => answers[i] === q.correct).length;
    setScores(sectionId, { correct, total: questions.length });
  };

  const reset = () => {
    setAnswers({});
    setChecked(false);
  };

  const correctCount = questions.filter((q, i) => answers[i] === q.correct).length;
  const allAnswered = questions.every((_, i) => answers[i] !== undefined);

  return (
    <div className="interactive">
      <div className="interactive-head">
        <span className="interactive-title">Comprehension check · {questions.length} questions</span>
        <span className="interactive-badge">Quiz</span>
      </div>
      <div className="quiz">
        {questions.map((q, qi) => {
          const ans = answers[qi];
          return (
            <div key={qi} className="quiz-q">
              <div className="q-text">
                <span className="q-num">{qi + 1}.</span>
                <span>{q.q}</span>
              </div>
              <div className="quiz-options">
                {q.options.map((opt, oi) => {
                  let cls = 'quiz-opt';
                  if (!checked && ans === oi) cls += ' selected';
                  if (checked) {
                    if (oi === q.correct) cls += ' correct';
                    else if (ans === oi) cls += ' wrong';
                  }
                  return (
                    <div key={oi} className={cls} onClick={() => pick(qi, oi)}>
                      <span className="marker" />
                      <span>{opt}</span>
                    </div>
                  );
                })}
              </div>
              {checked && (
                <div className={"quiz-feedback " + (ans === q.correct ? 'correct' : 'wrong')}>
                  {ans === q.correct ? '✓ Correct. ' : '✗ Not quite. '}
                  {q.explain}
                </div>
              )}
            </div>
          );
        })}

        <div className="row" style={{ marginTop: 14, justifyContent: 'space-between' }}>
          <div className="quiz-score">
            {checked
              ? <>You scored <strong>{correctCount}/{questions.length}</strong></>
              : <>{Object.keys(answers).length}/{questions.length} answered</>}
          </div>
          <div className="row">
            {checked
              ? <button className="btn" onClick={reset}>Try again</button>
              : <button className="btn primary" disabled={!allAnswered} onClick={check}>Check answers</button>}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Quiz });
