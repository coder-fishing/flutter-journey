'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowDownRight, ArrowRight, Check, ChevronDown, Circle, ClipboardList, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { lessons, searchLessons, stages } from '@/features/lessons/curriculum';
import { continueId, nextLesson, setProgress, statusOf, toggleStage, useJourney } from '@/features/progress/store';
import { statusLabels, type LessonStatus } from '@/lib/storage/model';

const filters = ['all', 'not_started', 'in_progress', 'completed'] as const;

export function Roadmap() {
  const { data, progressWritable } = useJourney();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<(typeof filters)[number]>('all');
  const [overrides, setOverrides] = useState<Record<string, boolean>>({});
  const done = lessons.filter((lesson) => statusOf(data, lesson.id) === 'completed').length;
  const stageCounts = stages.map((stage) => stage.lessons.filter((lesson) => statusOf(data, lesson.id) === 'completed').length);
  const finishedStages = stages.filter((stage, index) => stageCounts[index] === stage.lessons.length).length;
  const next = nextLesson(data);
  const percent = Math.round(100 * done / lessons.length);
  const matching = new Set(searchLessons(query).filter((lesson) => filter === 'all' || statusOf(data, lesson.id) === filter).map(({ id }) => id));
  const filtered = query.trim() !== '' || filter !== 'all';

  return <>
    <section className="hero" aria-labelledby="roadmap-title">
      <div className="hero-copy">
        <p className="hero-label">Flutter · Riverpod · Clean Architecture</p>
        <h1 id="roadmap-title">Lộ trình học Flutter</h1>
        <p>Từ widget đầu tiên đến ứng dụng production. Học theo từng checkpoint và lưu lại tiến độ của bạn.</p>
        <Button asChild variant="primary"><Link href={`/learn/${continueId(data)}`}>Tiếp tục học <ArrowRight /></Link></Button>
        {next ? <p className="hero-next">Bài đề xuất <Link href={`/learn/${next.id}`}>{next.title}</Link></p> : <p className="hero-next">Bạn đã hoàn thành lộ trình</p>}
      </div>
      <div className="hero-progress">
        <div className="progress-dial">
          <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" className="ring-track" /><circle cx="60" cy="60" r="52" pathLength="100" strokeDasharray={`${percent} 100`} className="ring-value" /></svg>
          <div><strong>{percent}%</strong><span>Hoàn thành</span></div>
        </div>
        <dl className="hero-stats">
          <div><dt>Bài đã học</dt><dd>{done}/{lessons.length}</dd></div>
          <div><dt>Bài còn lại</dt><dd>{lessons.length - done}</dd></div>
          <div><dt>Chặng đã xong</dt><dd>{finishedStages}/{stages.length}</dd></div>
        </dl>
      </div>
    </section>
    <section className="roadmap" aria-labelledby="stages-title">
      <div className="section-heading"><div><h2 id="stages-title">Các chặng học</h2><p>{stages.length} chặng · {lessons.length} bài học</p></div>
        <label className="field-search"><Search aria-hidden="true" /><input aria-label="Lọc bài học theo từ khóa" value={query} onChange={(event) => { setQuery(event.target.value); setOverrides({}); }} placeholder="Tìm theo tên hoặc từ khóa…" /></label>
      </div>
      <div className="filters" role="group" aria-label="Lọc theo tiến độ">
        {filters.map((item) => <button key={item} aria-pressed={item === filter} onClick={() => { setFilter(item); setOverrides({}); }}>{item === 'all' ? 'Tất cả bài học' : statusLabels[item]}</button>)}
      </div>
      {matching.size === 0 ? <div className="empty">Không tìm thấy bài học phù hợp.</div> : null}
      <ol className="timeline">
        {stages.map((stage, index) => {
          const visible = stage.lessons.filter((lesson) => matching.has(lesson.id));
          if (visible.length === 0) return null;
          const count = stageCounts[index];
          const open = filtered ? overrides[stage.id] ?? true : data.preferences.expandedStages.includes(stage.id);
          return <li className="timeline-item" id={stage.id} key={stage.id}>
            <span className={`timeline-marker ${count === stage.lessons.length ? 'timeline-done' : ''}`}>{count === stage.lessons.length ? <Check /> : String(index + 1).padStart(2, '0')}</span>
            <article className="stage-card">
              <h3><button className="stage-toggle" aria-expanded={open} aria-controls={`checkpoints-${stage.id}`} onClick={() => filtered
                ? setOverrides((previous) => ({ ...previous, [stage.id]: !open })) : toggleStage(stage.id)}>
                <span>{stage.title}</span><span className="stage-toggle-meta">{count}/{stage.lessons.length}<ChevronDown className={open ? 'rotated' : ''} /></span>
              </button></h3>
              <p>{stage.description}</p>
              <progress aria-label={`Tiến độ ${stage.title}`} value={count} max={stage.lessons.length} />
              <ul className="checkpoints" id={`checkpoints-${stage.id}`} hidden={!open}>
                {visible.map((lesson) => {
                  const status = statusOf(data, lesson.id);
                  return <li key={lesson.id}>
                    <label className={`checkpoint-check status-${status}`} title={statusLabels[status]}>
                      <input type="checkbox" aria-label={`Hoàn thành ${lesson.title}`} checked={status === 'completed'} disabled={!progressWritable}
                        onChange={(event) => setProgress(lesson.id, event.target.checked ? 'completed' : 'not_started')} />
                      {status === 'completed' ? <Check /> : status === 'in_progress' ? <Circle fill="currentColor" /> : null}
                    </label>
                    <Link href={`/learn/${lesson.id}`}>{lesson.title}<ArrowDownRight /></Link>
                    <select aria-label={`Tiến độ ${lesson.title}`} className={`status-select status-${status}`} value={status} disabled={!progressWritable} onChange={(event) => setProgress(lesson.id, event.target.value as LessonStatus)}>
                      {Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                    </select>
                  </li>;
                })}
              </ul>
              <Link className="stage-quiz-link" href={`/quiz/${stage.id}`} prefetch={false}>
                <ClipboardList aria-hidden="true" /> Trắc nghiệm cuối chặng <ArrowRight aria-hidden="true" />
              </Link>
            </article>
          </li>;
        })}
      </ol>
    </section>
  </>;
}
