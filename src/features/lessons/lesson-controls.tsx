'use client';

import { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { setProgress, statusOf, useJourney, visitLesson } from '@/features/progress/store';
import { statusLabels, type LessonStatus } from '@/lib/storage/model';

export function LessonControls({ lessonId }: { lessonId: string }) {
  const { data, progressWritable } = useJourney();
  const last = useRef<string | null>(null);
  useEffect(() => {
    if (last.current === lessonId) return;
    last.current = lessonId;
    visitLesson(lessonId);
  }, [lessonId]);
  const status = statusOf(data, lessonId);
  return <div className="lesson-controls">
    <select aria-label="Trạng thái bài học" value={status} disabled={!progressWritable} onChange={(event) => setProgress(lessonId, event.target.value as LessonStatus)}>
      {Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
    </select>
    {status !== 'completed' ? <Button variant="primary" disabled={!progressWritable} onClick={() => setProgress(lessonId, 'completed')}><Check /> Hoàn thành bài học</Button> : null}
  </div>;
}
