'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, RotateCcw, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAccountSession } from '@/features/auth/session';
import { parseBestScore, saveBestScore, scoreChanged, scoreKey } from './best-score';
import type { QuizQuestion, QuizResult } from './types';

interface QuizProps {
  stageId: string;
  questions: QuizQuestion[];
}

const unavailable = Symbol('quiz storage unavailable');

function subscribeToScores(listener: () => void) {
  window.addEventListener('storage', listener);
  window.addEventListener(scoreChanged, listener);
  return () => {
    window.removeEventListener('storage', listener);
    window.removeEventListener(scoreChanged, listener);
  };
}

export function Quiz({ stageId, questions }: QuizProps) {
  const { account, status } = useAccountSession();
  if (status === 'loading') return <p className="panel quiz-card" role="status">Đang tải trắc nghiệm…</p>;
  const storageKey = status === 'error' ? null : scoreKey(stageId, account?.id);
  return <QuizAttempt key={storageKey ?? stageId} stageId={stageId} questions={questions} storageKey={storageKey} />;
}

function QuizAttempt({ stageId, questions, storageKey }: QuizProps & { storageKey: string | null }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<QuizResult | null>(null);
  const [pending, setPending] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [storageError, setStorageError] = useState(false);
  const request = useRef<AbortController | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const focusNext = useRef(false);
  const total = questions.length;
  const answered = Object.keys(answers).length;
  const question = questions[index];
  const getScore = useCallback(() => {
    if (!storageKey) return unavailable;
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return unavailable;
    }
  }, [storageKey]);
  const stored = useSyncExternalStore(subscribeToScores, getScore, () => null);
  const best = stored === unavailable ? null : parseBestScore(stored, total);

  useEffect(() => () => request.current?.abort(), []);

  useEffect(() => {
    if (!focusNext.current) return;
    focusNext.current = false;
    heading.current?.focus();
  }, [index, result]);

  function moveTo(next: number) {
    if (next === index) return;
    focusNext.current = true;
    setIndex(next);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (answered !== total || request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setPending(true);
    setSubmitError('');
    try {
      const response = await fetch('/api/quizzes/score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stageId, answers: questions.map(({ id }) => ({ questionId: id, choiceId: answers[id] })) }),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error('Scoring failed');
      const scored: QuizResult = await response.json();
      if (controller.signal.aborted) return;
      focusNext.current = true;
      setResult(scored);
      if (storageKey) {
        try {
          saveBestScore(storageKey, { correct: scored.correct, total: scored.total });
          setStorageError(false);
        } catch {
          setStorageError(true);
        }
      }
    } catch {
      if (!controller.signal.aborted) setSubmitError('Chưa chấm được bài. Các lựa chọn của bạn vẫn còn. Hãy thử nộp lại.');
    } finally {
      request.current = null;
      if (!controller.signal.aborted) setPending(false);
    }
  }

  function restart() {
    focusNext.current = true;
    setAnswers({});
    setIndex(0);
    setResult(null);
    setSubmitError('');
  }

  return <div className="quiz-content">
    <p className="quiz-storage" role="status">{stored === unavailable || storageError ? 'Điểm tốt nhất hiện không lưu được trên trình duyệt này.'
      : best ? `Điểm tốt nhất trên trình duyệt này: ${best.correct}/${best.total}`
        : 'Điểm tốt nhất được lưu trên trình duyệt này.'}</p>
    {result ? <>
      <section className="panel quiz-card quiz-score" aria-labelledby="quiz-result">
        <h2 id="quiz-result" ref={heading} tabIndex={-1}>Kết quả trắc nghiệm</h2>
        <p><strong>{result.correct}/{result.total}</strong> câu đúng · {Math.round(result.correct / result.total * 100)}%</p>
        <div className="button-row">
          <Button type="button" variant="primary" onClick={restart}><RotateCcw aria-hidden="true" /> Làm lại</Button>
          <Button asChild><Link href={`/roadmap#${stageId}`}>Về lộ trình</Link></Button>
        </div>
      </section>
      <section aria-labelledby="quiz-review" className="quiz-review">
        <h2 id="quiz-review">Xem lại đáp án</h2>
        <ol>
          {result.review.map((entry, position) => {
            const item = questions[position];
            const correct = entry.selectedChoiceId === entry.correctChoiceId;
            const answer = item.choices.find((choice) => choice.id === entry.correctChoiceId);
            const selected = item.choices.find((choice) => choice.id === entry.selectedChoiceId);
            return <li key={entry.questionId} className="panel quiz-card">
              <h3>Câu {position + 1} · {item.prompt}</h3>
              <p className={correct ? 'quiz-correct' : 'quiz-incorrect'}>
                {correct ? <Check aria-hidden="true" /> : <X aria-hidden="true" />}
                <strong>{correct ? 'Đúng' : 'Sai'}</strong> · Bạn chọn {selected?.id.toUpperCase()}. {selected?.text}
              </p>
              {!correct && <p><strong>Đáp án đúng</strong> · {answer?.id.toUpperCase()}. {answer?.text}</p>}
              <p>{entry.explanation}</p>
              <Link href={`/learn/${entry.lessonId}#theory`} className="quiz-review-link text-link"><BookOpen aria-hidden="true" /> Xem lại bài học · {entry.lessonTitle}</Link>
            </li>;
          })}
        </ol>
      </section>
    </> : <form className="panel quiz-card quiz-attempt" onSubmit={submit} aria-busy={pending}>
      <div className="quiz-progress">
        <span>Câu {index + 1}/{total}</span><span aria-live="polite">Đã trả lời {answered}/{total}</span>
        <progress aria-label="Số câu đã trả lời" max={total} value={answered} />
      </div>
      <nav className="quiz-question-index" aria-label="Chuyển đến câu hỏi">
        {questions.map((item, position) => <button key={item.id} type="button" disabled={pending}
          aria-current={index === position ? 'step' : undefined}
          aria-label={`Câu ${position + 1}${answers[item.id] ? ', đã trả lời' : ', chưa trả lời'}`}
          data-answered={Boolean(answers[item.id])} onClick={() => moveTo(position)}>{position + 1}</button>)}
      </nav>
      <h2 ref={heading} id="quiz-question" tabIndex={-1}>{question.prompt}</h2>
      <fieldset key={question.id} className="quiz-options" aria-labelledby="quiz-question" disabled={pending}>
        {question.choices.map((choice) => <label className="quiz-option" key={choice.id}>
          <input type="radio" name={question.id} value={choice.id} checked={answers[question.id] === choice.id}
            onChange={() => setAnswers((current) => ({ ...current, [question.id]: choice.id }))} />
          <span className="quiz-choice-letter" aria-hidden="true">{choice.id.toUpperCase()}</span><span>{choice.text}</span>
        </label>)}
      </fieldset>
      <div className="quiz-actions">
        <div className="button-row">
          <Button type="button" disabled={pending || index === 0} onClick={() => moveTo(index - 1)}><ArrowLeft aria-hidden="true" /> Câu trước</Button>
          <Button type="button" disabled={pending || index === total - 1} onClick={() => moveTo(index + 1)}>Câu tiếp theo <ArrowRight aria-hidden="true" /></Button>
        </div>
        <Button type="submit" variant="primary" disabled={pending || answered !== total}
          aria-describedby={answered !== total ? 'quiz-submit-hint' : undefined}>{pending ? 'Đang chấm…' : 'Nộp bài'}</Button>
      </div>
      {answered !== total && <p id="quiz-submit-hint">Trả lời đủ {total} câu để nộp bài.</p>}
      {submitError && <p className="error-text" role="alert">{submitError}</p>}
    </form>}
  </div>;
}
