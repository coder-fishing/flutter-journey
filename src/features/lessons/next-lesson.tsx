'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useId, useRef, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { setProgress, statusOf, useJourney } from '@/features/progress/store';

export function NextLesson({ lessonId, lessonTitle, nextId, nextTitle }: {
  lessonId: string;
  lessonTitle: string;
  nextId: string;
  nextTitle: string;
}) {
  const { data, progressSave, progressWritable } = useJourney();
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const [error, setError] = useState('');
  const [confirming, setConfirming] = useState(false);
  const href = `/learn/${nextId}`;

  if (statusOf(data, lessonId) === 'completed' && !confirming) {
    return <Button asChild variant="primary"><Link href={href}>Bài tiếp theo <ArrowRight aria-hidden="true" /></Link></Button>;
  }

  async function continueToNext(completed: boolean) {
    if (completed) {
      setConfirming(true);
      const saved = await setProgress(lessonId, 'completed');
      setConfirming(false);
      if (!saved) {
        setError('Chưa lưu được tiến độ. Bạn có thể thử lại hoặc chuyển tiếp.');
        return;
      }
    }
    dialog.current?.close();
    router.push(href);
  }

  return <>
    <Button type="button" variant="primary" aria-haspopup="dialog" onClick={() => { setError(''); dialog.current?.showModal(); }}>
      Bài tiếp theo <ArrowRight aria-hidden="true" />
    </Button>
    <dialog ref={dialog} className="lesson-completion-dialog" aria-labelledby={titleId} aria-describedby={descriptionId}
      onCancel={(event) => { if (confirming) event.preventDefault(); }}>
      <div className="lesson-dialog-heading">
        <h2 id={titleId}>Bạn đã học xong bài này chưa?</h2>
        <Button type="button" variant="ghost" className="icon-button" aria-label="Đóng xác nhận" disabled={confirming} onClick={() => dialog.current?.close()}>
          <X aria-hidden="true" />
        </Button>
      </div>
      <p id={descriptionId}>Đánh dấu <strong>{lessonTitle}</strong> đã hoàn thành trước khi mở <strong>{nextTitle}</strong>.</p>
      {error ? <p role="alert">{error}</p> : null}
      {!progressWritable && !confirming ? <p role="status">{progressSave === 'error' ? 'Chưa tải được tiến độ.' : 'Đang cập nhật tiến độ…'}</p> : null}
      <div className="lesson-dialog-actions">
        <Button type="button" disabled={confirming} onClick={() => continueToNext(false)}>Chưa, học tiếp</Button>
        <Button type="button" variant="primary" disabled={!progressWritable || confirming} onClick={() => continueToNext(true)}>
          <Check aria-hidden="true" /> {confirming ? 'Đang lưu…' : 'Đã hoàn thành'}
        </Button>
      </div>
    </dialog>
  </>;
}
